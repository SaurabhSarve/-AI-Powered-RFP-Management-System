const Vendor = require('../models/Vendor');

exports.listVendors = async (req, res, next) => {
  try {
    const vendors = await Vendor.find().sort({ name: 1 }).lean();
    res.json(vendors);
  } catch (err) { next(err); }
};

exports.createVendor = async (req, res, next) => {
  try {
    const payload = req.body;
    if (!payload.name || !payload.email) return res.status(400).json({ error: 'name & email are required' });
    const vendor = await Vendor.create(payload);
    res.status(201).json(vendor);
  } catch (err) { next(err); }
};

exports.updateVendor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updated = await Vendor.findByIdAndUpdate(id, req.body, { new: true });
    res.json(updated);
  } catch (err) { next(err); }
};

exports.getVendor = async (req, res, next) => {
  try {
    const vendor = await Vendor.findById(req.params.id).lean();
    if (!vendor) return res.status(404).json({ error: 'Vendor not found' });
    res.json(vendor);
  } catch (err) { next(err); }
};
