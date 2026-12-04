const express = require("express");
const router = express.Router();

const Payment = require("../models/Payment");
const predictExpenses = require("../services/expensePrediction");
const authMiddleware = require("../middleware/authMiddleware");

// EXPENSE PREDICTION
router.get("/", authMiddleware, async (req, res) => {
    try {
        // Fetch logged-in user's payments
        const payments = await Payment.find({
            userId: req.user.id
        });

        // Generate expense prediction
        const prediction = predictExpenses(payments);

        res.json({
            message: "Prediction successful",
            prediction
        });

    } catch (error) {
        console.log("Prediction Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;