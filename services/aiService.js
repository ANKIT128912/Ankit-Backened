const axios = require("axios");

const API_KEY = "AIzaSyCcKMzCQbmlDhYk-Xyl9lkHpxdllFY9mw0";

const getExplanation = async (topic) => {
  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `Explain ${topic} in simple terms with examples.`,
              },
            ],
          },
        ],
      }
    );

    return response.data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.log("FULL ERROR:", error.response?.data || error.message);
    return "Error generating explanation";
  }
};

module.exports = { getExplanation };