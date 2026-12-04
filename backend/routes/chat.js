const express = require("express");
const router = express.Router();

const Payment = require("../models/Payment");
const authMiddleware = require("../middleware/authMiddleware");
const chatWithAI = require("../services/geminiChat");

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { question } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({
        message: "Please enter a question."
      });
    }

    if (question.length > 500) {
      return res.status(400).json({
        message: "Question is too long. Please keep it under 500 characters."
      });
    }

    const payments = await Payment.find({
      userId: req.user.id
    });

    const financialSummary = {
      totalPayments: payments.reduce(
        (sum, p) => sum + Number(p.amount || 0), 0
      ),
      totalPaid: payments
        .filter(p => p.status === "Paid")
        .reduce((sum, p) => sum + Number(p.amount || 0), 0),
      totalPending: payments
        .filter(p => p.status === "Pending")
        .reduce((sum, p) => sum + Number(p.amount || 0), 0),
      totalOverdue: payments
        .filter(p => p.status === "Overdue")
        .reduce((sum, p) => sum + Number(p.amount || 0), 0),
      paymentCount: payments.length
    };

    const answer = await chatWithAI(
      question.trim(),
      financialSummary
    );

    res.json({ answer });

  } catch (error) {
    console.error("Chatbot Error:", error.message);

    res.status(500).json({
      message: "Unable to get an AI response. Please try again."
    });
  }
});

module.exports = router;