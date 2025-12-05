// backend/src/services/ai/proposalParser.js
const groq = require('./groqClient'); // adjust path if needed
const logger = require('../utils/logger'); // logger path

function heuristicProposalParse(text) {
  const parsed = {
    vendorName: null,
    contactEmail: null,
    lineItems: [],
    totalPrice: null,
    deliveryDays: null,
    paymentTerms: null,
    warranty: null,
    notes: text,
    confidence: 0.5
  };

  // try common "Total" patterns
  const total = text.match(/total[:=]?\s*\$?\s*([0-9,]+(\.[0-9]+)?)/i);
  if (total) parsed.totalPrice = Number(total[1].replace(/[, ]/g, ""));

  // loose line item pattern (qty name @ unit)
  const li = /(\d+)\s+([A-Za-z0-9\-\(\)\/\s]{2,80}?)\s*@\s*\$?\s*([0-9,]+(?:\.[0-9]+)?)/gi;
  let m;
  while ((m = li.exec(text)) !== null) {
    try {
      const qty = Number(m[1]);
      const name = m[2].trim();
      const unit = Number(m[3].replace(/[, ]/g, ""));
      parsed.lineItems.push({ name, quantity: qty, unitPrice: unit, totalPrice: qty * unit, specs: {} });
    } catch (e) {
      // ignore malformed
    }
  }

  const d = text.match(/delivery[:\s]*within\s*(\d{1,3})\s*days/i) ||
            text.match(/delivery[:\s]*(\d{1,3})\s*days/i);
  if (d) parsed.deliveryDays = Number(d[1]);

  const warr = text.match(/warranty[:\s]*(\d+)\s*(year|years|yr|yrs)/i);
  if (warr) parsed.warranty = `${warr[1]} year${warr[1] > 1 ? "s" : ""}`;

  const email = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  if (email) parsed.contactEmail = email[0];

  parsed.completenessScore = (parsed.lineItems.length && parsed.totalPrice) ? 1 : 0.5;
  return parsed;
}

exports.parse = async function (emailText) {
  const SYSTEM = `You are an assistant that extracts vendor proposal details into JSON.
Return a JSON object with keys: lineItems (array with name, quantity, unitPrice, totalPrice), totalPrice, deliveryDays, paymentTerms, warranty, contactEmail, vendorName, completenessScore, confidence.`;

  try {
    // call the groq client - ensure it returns raw text containing JSON
    const text = await groq.callGroq(SYSTEM, `Email content:\n\n${emailText}`, {
      temperature: 0.0,
      maxTokens: 1000
    });

    const jsonText = (text || '').trim();
    const first = jsonText.indexOf("{");
    const last = jsonText.lastIndexOf("}");
    const maybe = first >= 0 && last > first ? jsonText.slice(first, last + 1) : jsonText;

    const parsed = JSON.parse(maybe);
    parsed.completenessScore ??= (parsed.lineItems && parsed.totalPrice) ? 1 : 0.5;
    parsed.confidence ??= 0.8;

    return parsed;
  } catch (err) {
    logger.error("proposalParser: failed Groq or JSON.parse; falling back to heuristic", err?.message || err);
    return heuristicProposalParse(emailText || '');
  }
};
