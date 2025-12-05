// backend/src/services/ai/rfpExtractor.js
const groq = require("./groqClient");
const logger = require("../utils/logger");

const SYSTEM = `You are a JSON extractor...`;

function heuristicParse(nl_text) {
  const out = {
    title: null,
    budget: null,
    deliveryDays: null,
    items: [],
    paymentTerms: null,
    warranty: null,
    notes: nl_text
  };

  const b = nl_text.match(/\$?\s*([0-9,]{2,})/);
  if (b) out.budget = Number(b[1].replace(/[, ]/g, ""));

  const d = nl_text.match(/(\d{1,3})\s*(days|day)/i);
  if (d) out.deliveryDays = parseInt(d[1]);

  const itemRegex = /(\d+)\s+([A-Za-z\- ]{3,30}(?:monitor|laptop|desk|chair|copy|table|server|switch|firewall|monitor))/gi;
  let m;
  while ((m = itemRegex.exec(nl_text)) !== null) {
    out.items.push({ name: m[2].trim(), quantity: Number(m[1]), specs: {} });
  }

  const pay = nl_text.match(/net\s*(\d{1,3})/i);
  if (pay) out.paymentTerms = `net ${pay[1]}`;

  const warr = nl_text.match(/(\d+)\s*(year|years|yr|yrs)/i);
  if (warr) out.warranty = `${warr[1]} year${warr[1] > 1 ? "s" : ""}`;

  out.title = out.items.length ? out.items.map(i => i.name).slice(0, 2).join(", ") : "RFP";

  return out;
}

exports.extract = async function (nl_text) {
  try {
    const text = await groq.callGroq(
      SYSTEM,
      nl_text + "\n\nReturn JSON now.",
      { temperature: 0.0, maxTokens: 600 }
    );

    const jsonText = text.trim();
    const first = jsonText.indexOf("{");
    const last = jsonText.lastIndexOf("}");
    const maybe = first >= 0 && last > first ? jsonText.slice(first, last + 1) : jsonText;

    return JSON.parse(maybe);
  } catch (err) {
    logger.error("rfpExtractor error", err?.message || err);
    return heuristicParse(nl_text);
  }
};
