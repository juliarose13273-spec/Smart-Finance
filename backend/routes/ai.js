const express = require("express");
const router = express.Router();

const Payment = require("../models/Payment");
const authMiddleware = require("../middleware/authMiddleware");
const generateAIRecommendations = require("../services/geminiAI");

router.get("/recommendations", authMiddleware, async (req, res) => {
  try {
    const payments = await Payment.find({
      userId: req.user.id
    });

    const totalPayments = payments.reduce(
      (sum, payment) => sum + payment.amount,
      0
    );

    const totalPaid = payments
      .filter(payment => payment.status === "Paid")
      .reduce((sum, payment) => sum + payment.amount, 0);

    const totalPending = payments
      .filter(payment => payment.status === "Pending")
      .reduce((sum, payment) => sum + payment.amount, 0);

    const totalOverdue = payments
      .filter(payment => payment.status === "Overdue")
      .reduce((sum, payment) => sum + payment.amount, 0);

    const categoryTotals = {};

    payments.forEach(payment => {
      categoryTotals[payment.category] =
        (categoryTotals[payment.category] || 0) + payment.amount;
    });

    const financialSummary = {
      totalPayments,
      totalPaid,
      totalPending,
      totalOverdue,
      paymentCount: payments.length,
      categoryTotals
    };

    const recommendations =
      await generateAIRecommendations(financialSummary);

    res.json({
      message: "AI recommendations generated successfully!",
      recommendations
    });

  } catch (error) {
    console.error("AI Recommendation Error:", error.message);

    res.status(500).json({
      message: "Unable to generate AI recommendations."
    });
  }
});

module.exports = router;