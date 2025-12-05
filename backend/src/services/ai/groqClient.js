// backend/src/services/ai/groqClient.js
const Groq = require("groq-sdk");
const logger = require("../utils/logger");

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

async function callGroq(systemPrompt, userPrompt, opts = {}) {
  const model = process.env.GROQ_MODEL || "llama3-70b-8192";

  try {
    const response = await client.chat.completions.create({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: opts.temperature ?? 0.0,
      max_tokens: opts.maxTokens ?? 1500
    });

    return response.choices?.[0]?.message?.content ?? "";
  } catch (err) {
    logger.error("Groq error", err);
    throw err;
  }
}

module.exports = { callGroq };
