const express = require("express");
const router = express.Router();
const Payment = require("../models/Payment");
const predictExpenses = require("../services/expensePrediction");
const jwt = require("jsonwebtoken");

router.get("/", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "Token missing",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const payments = await Payment.find({
      user: decoded.id,
    });

    const prediction = predictExpenses(payments);

    res.json({
      message: "Prediction successful",
      prediction,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;