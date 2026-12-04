const express = require("express");
const router = express.Router();

const Payment = require("../models/Payment");
const authMiddleware = require("../middleware/authMiddleware");

// ADD PAYMENT
router.post("/", authMiddleware, async (req, res) => {
    try {
        const payment = new Payment({
            userId: req.user.id,
            title: req.body.title,
            category: req.body.category,
            amount: req.body.amount,
            dueDate: req.body.dueDate,
            notes: req.body.notes
        });

        await payment.save();

        res.status(201).json({
            message: "Payment added successfully!",
            payment
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// GET ALL PAYMENTS + AUTOMATIC OVERDUE DETECTION
router.get("/", authMiddleware, async (req, res) => {
    try {

        // Get tomorrow's starting time
        const tomorrow = new Date();
        tomorrow.setHours(0, 0, 0, 0);
        tomorrow.setDate(tomorrow.getDate() + 1);

        // Find and update overdue payments
        const result = await Payment.updateMany(
            {
                userId: req.user.id,
                status: "Pending",
                dueDate: { $lt: tomorrow }
            },
            {
                $set: { status: "Overdue" }
            }
        );

        console.log(
            "Overdue payments updated:",
            result.modifiedCount
        );

        // Get all payments
        const payments = await Payment.find({
            userId: req.user.id
        }).sort({ dueDate: 1 });

        res.json(payments);

    } catch (error) {
        console.log("Overdue Error:", error);

        res.status(500).json({
            message: error.message
        });
    }
});


// UPDATE PAYMENT
router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const allowedFields = [
            "title",
            "category",
            "amount",
            "dueDate",
            "status",
            "notes"
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const payment = await Payment.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!payment) {
            return res.status(404).json({
                message: "Payment not found!"
            });
        }

        res.json({
            message: "Payment updated successfully!",
            payment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// DELETE PAYMENT
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const payment = await Payment.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!payment) {
            return res.status(404).json({
                message: "Payment not found!"
            });
        }

        res.json({
            message: "Payment deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;