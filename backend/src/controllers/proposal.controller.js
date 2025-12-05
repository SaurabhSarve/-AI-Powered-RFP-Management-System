// backend/src/controllers/proposal.controller.js
const Proposal = require('../models/Proposal');
const rfpModel = require('../models/RFP');
const Vendor = require('../models/Vendor');
const proposalParser = require('../services/ai/proposalParser');
const logger = require('../services/utils/logger');

exports.parseProposal = async (req, res, next) => {
  try {
    const { rfpId } = req.params;
    const { vendorId, rawText } = req.body;
    if (!rfpId || !vendorId || !rawText) return res.status(400).json({ error: 'rfpId, vendorId, rawText required' });

    const parsed = await proposalParser.parse(rawText);
    const proposal = await Proposal.create({
      rfpId,
      vendorId,
      rawText,
      lineItems: parsed.lineItems || [],
      totalPrice: parsed.totalPrice || parsed.total_amount || null,
      deliveryDays: parsed.deliveryDays || null,
      paymentTerms: parsed.paymentTerms || null,
      warranty: parsed.warranty || null,
      completenessScore: parsed.completenessScore ?? 0,
      confidence: parsed.confidence ?? 0,
      parsedAt: new Date()
    });

    res.status(201).json({ proposal });
  } catch (err) {
    next(err);
  }
};

exports.listProposalsByRfp = async (req, res, next) => {
  try {
    const { rfpId } = req.params;
    const proposals = await Proposal.find({ rfpId }).populate('vendorId').lean();
    res.json(proposals);
  } catch (err) {
    next(err);
  }
};
