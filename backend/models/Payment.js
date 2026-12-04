const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    title: {
        type: String,
        required: true
    },

    category: {
        type: String,
        enum: ["EMI", "Kuri", "Insurance", "Credit Card", "Utility Bill", "FD Renewal", "Other"],
        required: true
    },

    amount: {
        type: Number,
        required: true
    },

    dueDate: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: ["Pending", "Paid", "Overdue"],
        default: "Pending"
    },

    notes: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Payment", paymentSchema);