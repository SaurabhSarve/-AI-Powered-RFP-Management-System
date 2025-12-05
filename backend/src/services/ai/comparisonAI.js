// backend/src/services/ai/comparisonAI.js
const groq = require("./groqClient");
const logger = require("../utils/logger");

exports.explain = async function (rfp, proposals, scores) {
  try {
    const SYSTEM = `You are a procurement assistant...`;

    const userPrompt = `
RFP: ${JSON.stringify(rfp)}
Proposals: ${JSON.stringify(proposals)}
Scores: ${JSON.stringify(scores)}
Return short explanation.
    `;

    const text = await groq.callGroq(SYSTEM, userPrompt, {
      temperature: 0.2,
      maxTokens: 400
    });

    return text.trim();
  } catch (err) {
    logger.error("comparisonAI error", err?.message || err);

    const vendors = Object.entries(scores || {});
    if (!vendors.length) return "No proposals to compare.";

    let best = vendors[0];
    for (const v of vendors) {
      if ((v[1].finalScore ?? 0) > (best[1].finalScore ?? 0)) best = v;
    }

    return [
      `• Recommendation: ${best[1].vendorName || best[0]} (highest final score).`,
      `• Price vs peers: ${vendors
        .map(v => `${v[1].vendorName || v[0]} ${v[1].totalPrice ? "$" + v[1].totalPrice : "-"}`)
        .join("; ")}`,
      "• Note: AI explanation not available — deterministic fallback."
    ].join("\n");
  }
};
