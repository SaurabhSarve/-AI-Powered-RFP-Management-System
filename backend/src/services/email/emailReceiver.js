// utils/simulateInboundEmail.js
const axios = require("axios");

module.exports = {
  simulateInboundEmail: async function (payload, url = 'http://localhost:4000/api/email/receive') {
    try {
      console.log("➡️ Simulating inbound email POST to:", url);
      console.log("Payload:", payload);

      const response = await axios.post(url, payload, {
        headers: {
          "Content-Type": "application/json"
        }
      });

      console.log("✅ Inbound email simulation successful");
      console.log("Response:", response.data);

      return response.data;
    } catch (err) {
      console.error("❌ Inbound email simulation failed");
      if (err.response) {
        console.error("Status:", err.response.status);
        console.error("Response:", err.response.data);
      } else {
        console.error("Error:", err.message);
      }
      throw err;
    }
  }
};
