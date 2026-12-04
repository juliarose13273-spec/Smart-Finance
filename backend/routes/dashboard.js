const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// PROTECTED DASHBOARD ROUTE
router.get("/", authMiddleware, (req, res) => {
    res.json({
        message: "Welcome to Smart Finance Dashboard!",
        userId: req.user.id,
        features: [
            "Income & Expenses",
            "Upcoming Payments",
            "Pending Payments",
            "Payment History"
        ]
    });
});

module.exports = router;