const express = require("express");
const router = express.Router();

const Payment = require("../models/Payment");
const authMiddleware = require("../middleware/authMiddleware");
const generateFinancialAnalysis = require("../services/financialAnalysis");

// GET FINANCIAL ANALYSIS
router.get("/", authMiddleware, async (req, res) => {
    try {
        const payments = await Payment.find({
            userId: req.user.id
        });

        const analysis = generateFinancialAnalysis(payments);

        res.json({
            message: "Financial analysis generated successfully!",
            analysis
        });

    } catch (error) {
        console.error("Financial Analysis Error:", error);

        res.status(500).json({
            message: "Unable to generate financial analysis."
        });
    }
});

module.exports = router;