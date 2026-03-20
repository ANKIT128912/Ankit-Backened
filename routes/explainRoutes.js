const express = require("express");
const router = express.Router();
const { getExplanation } = require("../services/aiService");

router.post("/explain", async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic) {
      return res.status(400).json({ message: "Topic is required" });
    }

    // 🔥 THIS LINE IS IMPORTANT
    const explanation = await getExplanation(topic);

    res.json({ message: explanation });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error generating explanation" });
  }
});

module.exports = router;