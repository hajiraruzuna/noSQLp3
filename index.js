// index.js
require("dotenv").config(); // Load .env variables
const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());

// Get PORT & MONGO_URI from .env
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// MongoDB connection logic
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("✅ Connected to MongoDB");
  // Start server only after DB connection
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
})
.catch((error) => {
  console.error("❌ Error connecting to MongoDB:", error.message);
  process.exit(1); // Exit if DB connection fails
});

// Default route
app.get("/", (req, res) => {
  res.send("Job Tracker API is running...");
});