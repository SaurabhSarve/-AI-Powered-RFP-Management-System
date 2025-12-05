const express = require('express');
const router = express.Router();
const vendorController = require('../controllers/vendor.controller');

router.get('/', vendorController.listVendors);
router.post('/', vendorController.createVendor);
router.put('/:id', vendorController.updateVendor);
router.get('/:id', vendorController.getVendor);

module.exports = router;
