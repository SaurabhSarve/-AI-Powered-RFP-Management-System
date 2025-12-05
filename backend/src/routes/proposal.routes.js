// backend/src/routes/proposal.routes.js
const express = require('express');
const router = express.Router();
const proposalController = require('../controllers/proposal.controller');

// admin/testing endpoint to parse raw text into a proposal for an RFP
router.post('/parse/:rfpId', proposalController.parseProposal);

// list proposals for an RFP
router.get('/rfp/:rfpId', proposalController.listProposalsByRfp);

module.exports = router;
