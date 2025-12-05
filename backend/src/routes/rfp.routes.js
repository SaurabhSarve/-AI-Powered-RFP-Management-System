const express = require('express');
const router = express.Router();
const rfpController = require('../controllers/rfp.controller');

// Create RFP from natural language
router.post('/', rfpController.createRfp);

// List RFPs
router.get('/', rfpController.listRfps);

// Get a single RFP with proposals & comparison
router.get('/:id', rfpController.getRfp);

// Send RFP to vendors
router.post('/:id/send', rfpController.sendRfp);

// Compare RFP proposals
router.get('/:id/compare', rfpController.compareRfp);

module.exports = router;
