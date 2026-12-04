const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Authentication Routes
console.log("Authentication routes loaded!");

const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

// Financial Analysis Routes
const analysisRoutes = require("./routes/analysis");
app.use("/api/analysis", analysisRoutes);

// Gemini AI Routes
const aiRoutes = require("./routes/ai");
app.use("/api/ai", aiRoutes);
// AI Chatbot Routes
const chatRoutes = require("./routes/chat");
app.use("/api/chat", chatRoutes);
// Expense Prediction Routes
const predictionRoutes = require("./routes/prediction");
app.use("/api/prediction", predictionRoutes);

// Dashboard Routes
const dashboardRoutes = require("./routes/dashboard");
app.use("/api/dashboard", dashboardRoutes);

// Payment Routes
const paymentRoutes = require("./routes/payment");
app.use("/api/payments", paymentRoutes);

// MongoDB Connection
console.log("Connecting to MongoDB...");

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });

// Home Route
app.get("/", (req, res) => {
    res.send("Smart Finance Backend is Running!");
});

// Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});