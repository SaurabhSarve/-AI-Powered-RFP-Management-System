// backend/src/services/email/sendEmail.js
const transporter = require('../../config/email'); // ensure correct path
const logger = require('../utils/logger');

async function sendEmail(to, subject, body, opts = {}) {
  try {
    const from = process.env.SMTP_FROM || process.env.SMTP_USER;
    if (!from) throw new Error('SMTP_FROM or SMTP_USER not configured');

    const mailOptions = {
      from,
      to,
      subject,
      text: body || '',
      html: opts.html || undefined,
      replyTo: opts.replyTo || undefined,
      attachments: opts.attachments || undefined,
      inReplyTo: opts.inReplyTo || undefined,
      references: opts.references || undefined,
      headers: opts.headers || undefined
    };

    logger.info('Sending email with', { from, to, subject });

    const info = await transporter.sendMail(mailOptions);

    logger.info('Email sent', { to, subject, messageId: info && info.messageId ? info.messageId : null });

    return { ok: true, messageId: info && info.messageId ? info.messageId : null, info };
  } catch (err) {
    logger.error('sendEmail failed', err?.message || err);
    throw err;
  }
}

module.exports = sendEmail;
