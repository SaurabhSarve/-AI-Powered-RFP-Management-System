// backend/src/models/Proposal.js
const mongoose = require('mongoose');

const LineItemSchema = new mongoose.Schema({
  name: String,
  quantity: Number,
  unitPrice: Number,
  totalPrice: Number,
  specs: mongoose.Schema.Types.Mixed
}, { _id: false });

const ProposalSchema = new mongoose.Schema({
  rfpId: { type: mongoose.Schema.Types.ObjectId, ref: 'RFP', required: false, index: true },
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: false, index: true },
  receivedAt: { type: Date, default: Date.now },
  sourceEmailId: String,
  rawText: String,
  lineItems: [LineItemSchema],
  totalPrice: Number,
  deliveryDays: Number,
  paymentTerms: String,
  warranty: String,
  attachments: [String],
  completenessScore: Number,
  confidence: Number,
  parsedAt: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

ProposalSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('Proposal', ProposalSchema);
