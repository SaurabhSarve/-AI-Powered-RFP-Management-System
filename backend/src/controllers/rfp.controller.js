const RFP = require('../models/RFP');
const Proposal = require('../models/Proposal');
const Vendor = require('../models/Vendor');
const rfpExtractor = require('../services/ai/rfpExtractor');
const sendEmail = require('../services/email/sendEmail');
const scoringEngine = require('../services/scoring/scoringEngine');
const comparisonAI = require('../services/ai/comparisonAI');
const logger = require('../services/utils/logger');

exports.createRfp = async (req, res, next) => {
  try {
    const { nl_text } = req.body;
    if (!nl_text) return res.status(400).json({ error: 'nl_text is required' });

    // Extract structured RFP via AI
    const parsed = await rfpExtractor.extract(nl_text);

    const rfp = await RFP.create({
      title: parsed.title || parsed.items?.map(i => i.name).join(', ') || 'RFP',
      description: nl_text,
      budget: parsed.budget ?? null,
      deliveryDays: parsed.deliveryDays ?? null,
      items: parsed.items || [],
      paymentTerms: parsed.paymentTerms || null,
      warranty: parsed.warranty || null
    });

    res.status(201).json({ rfp });
  } catch (err) {
    next(err);
  }
};

exports.listRfps = async (req, res, next) => {
  try {
    const rfps = await RFP.find().sort({ createdAt: -1 }).lean();
    res.json(rfps);
  } catch (err) {
    next(err);
  }
};

exports.getRfp = async (req, res, next) => {
  try {
    const { id } = req.params;
    const rfp = await RFP.findById(id).lean();
    if (!rfp) return res.status(404).json({ error: 'RFP not found' });

    const proposals = await Proposal.find({ rfpId: id }).populate('vendorId').lean();

    // compute a simple comparison server-side (scoringEngine can be used by compare endpoint)
    res.json({ rfp, proposals });
  } catch (err) {
    next(err);
  }
};

exports.sendRfp = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { vendorIds } = req.body;
    if (!Array.isArray(vendorIds) || vendorIds.length === 0) {
      return res.status(400).json({ error: 'vendorIds required' });
    }
    const rfp = await RFP.findById(id);
    if (!rfp) return res.status(404).json({ error: 'RFP not found' });

    const vendors = await Vendor.find({ _id: { $in: vendorIds } });
    const results = [];
    for (const v of vendors) {
      // compose email body
      const subject = `RFP: ${rfp.title} — Request for Proposal`;
      const body = `Hello ${v.contactPerson || v.name},

Please find our Request for Proposal below.

RFP Title: ${rfp.title}
Description: ${rfp.description}
Budget: ${rfp.budget || 'N/A'}
Delivery (days): ${rfp.deliveryDays || 'N/A'}

Items:
${(rfp.items || []).map(it => `- ${it.quantity} x ${it.name} ${it.specs ? JSON.stringify(it.specs) : ''}`).join('\n')}

Please reply to this email with your proposal. To help our parser, you may include prices in the email body like:
Laptop: 20 × $1200 = $24000

--- BEGIN RFP METADATA ---
RFP-ID: ${rfp._id}
--- END RFP METADATA ---

Thank you,
Procurement Team
`;

      const sent = await sendEmail(v.email, subject, body);
      results.push({ vendorId: v._id, messageId: sent.messageId || null });
    }

    // update selected vendors on RFP
    rfp.selectedVendors = vendorIds;
    await rfp.save();

    res.json({ sent: results });
  } catch (err) {
    next(err);
  }
};

exports.compareRfp = async (req, res, next) => {
  try {
    const { id } = req.params;
    const rfp = await RFP.findById(id).lean();
    if (!rfp) return res.status(404).json({ error: 'RFP not found' });

    const proposals = await Proposal.find({ rfpId: id }).populate('vendorId').lean();
    // scoringEngine produces deterministic scores object
    const scores = scoringEngine.scoreAll(rfp, proposals);

    // call AI helper for explanation / recommendation (non-deterministic; optional)
    const explanation = await comparisonAI.explain(rfp, proposals, scores);

    // pick recommended vendor (highest finalScore)
    let recommendedVendor = null;
    let best = -Infinity;
    for (const [vid, sc] of Object.entries(scores)) {
      if (sc.finalScore > best) {
        best = sc.finalScore;
        recommendedVendor = vid;
      }
    }

    res.json({ rfpId: id, generatedAt: new Date(), scores, recommendedVendor, explanation });
  } catch (err) {
    next(err);
  }
};
