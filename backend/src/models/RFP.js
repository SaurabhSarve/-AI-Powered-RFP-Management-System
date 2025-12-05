const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  name: String,
  quantity: Number,
  specs: mongoose.Schema.Types.Mixed,
  unit: { type: String, default: 'each' }
}, { _id: false });

const Rfpschema = new mongoose.Schema({
  title: { type: String },
  description: String, // raw NL input
  budget: Number,
  deliveryDays: Number,
  items: [ItemSchema],
  paymentTerms: String,
  warranty: String,
  selectedVendors: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Vendor' }],
  status: { type: String, default: 'open' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('RFP', Rfpschema);
