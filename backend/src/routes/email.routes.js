// backend/src/routes/email.routes.js
const express = require('express');
const router = express.Router();
const emailController = require('../controllers/email.controller');

// webhook receiver for inbound email provider (or manual POST for demo)
// body should contain: from, to, subject, text, html, messageId, attachments (optional)
router.post('/receive', emailController.receiveEmail);

// optional: list stored raw logs (not persisted by default — could be extended)
router.get('/logs', emailController.listLogs);

module.exports = router;
