// backend/src/controllers/email.controller.js
const Proposal = require('../models/Proposal');
const Vendor = require('../models/Vendor');
const RFP = require('../models/RFP');
const proposalParser = require('../services/ai/proposalParser');
const logger = require('../services/utils/logger');
const { saveAttachment } = require('../services/utils/fileHandler'); // path may vary

// simple in-memory logs for demo
const emailLogs = [];

exports.listLogs = async (req, res) => {
  return res.json(emailLogs);
};

exports.receiveEmail = async (req, res, next) => {
  try {
    const { from, to, subject, text, html, messageId, attachments } = req.body;
    const rawText = (text || html || '') + '';

    // save a lightweight log (for demo/inspection)
    const logEntry = { id: messageId || Date.now().toString(), from, to, subject, body: rawText, receivedAt: new Date() };
    emailLogs.unshift(logEntry);
    if (emailLogs.length > 200) emailLogs.pop();

    // try to discover RFP-ID in text metadata (support both ObjectId and short tokens)
    let rfpId = null;
    const rfpMatchObjId = rawText.match(/RFP-ID:\s*([0-9a-fA-F]{24})/i);
    const rfpMatchShort = rawText.match(/RFP-ID:\s*([0-9a-fA-F\-]+)/i);
    if (rfpMatchObjId) rfpId = rfpMatchObjId[1];
    else if (rfpMatchShort) rfpId = rfpMatchShort[1];

    // attempt to find matching vendor by email (exact or domain)
    let vendor = null;
    if (from) {
      vendor = await Vendor.findOne({ email: { $regex: `^${from}$`, $options: 'i' } })
             || await Vendor.findOne({ email: { $regex: from.split('@')[1] || '', $options: 'i' } });
    }

    // parse proposal with AI (or heuristic fallback)
    const parsed = await proposalParser.parse(rawText);

    // If we couldn't find RFP or Vendor, return parse result for manual attach
    if (!rfpId || !vendor) {
      logger.info('Email received but missing rfp or vendor', { rfpId, vendorFound: !!vendor, from });
      return res.json({ parsed, note: 'missing_rfp_or_vendor', rfpId, vendorFound: !!vendor, logId: logEntry.id });
    }

    // optionally save attachments (if your webhook provides base64 buffers or URLs)
    const savedAttachments = [];
    if (attachments && Array.isArray(attachments) && attachments.length) {
      for (const a of attachments) {
        try {
          // a could be { filename, content (base64) } or { filename, url }
          if (a.content) {
            const buffer = Buffer.from(a.content, 'base64');
            const filePath = saveAttachment(a.filename, buffer);
            savedAttachments.push(filePath);
          } else if (a.url) {
            // For remote URLs you'd download them here (not implemented).
            savedAttachments.push(a.url);
          }
        } catch (e) {
          logger.error('attachment save failed', e?.message || e);
        }
      }
    }

    // Create Proposal
    const proposal = await Proposal.create({
      rfpId: rfpId,
      vendorId: vendor._id,
      sourceEmailId: messageId || null,
      rawText,
      lineItems: parsed.lineItems || [],
      totalPrice: parsed.totalPrice || parsed.total_amount || null,
      deliveryDays: parsed.deliveryDays || null,
      paymentTerms: parsed.paymentTerms || null,
      warranty: parsed.warranty || null,
      attachments: savedAttachments,
      completenessScore: parsed.completenessScore ?? 0,
      confidence: parsed.confidence ?? 0,
      parsedAt: new Date()
    });

    return res.json({ ok: true, proposal });
  } catch (err) {
    next(err);
  }
};
