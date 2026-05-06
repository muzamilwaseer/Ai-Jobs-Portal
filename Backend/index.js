// backend/index.js

require("dotenv").config();
console.log("JWT:", process.env.JWT_SECRET);
const express = require("express");
const app = express();

// Middleware
app.use(express.json());

// Routes
const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// Server
app.listen(5000, () => {
  console.log("Server started on port 5000");
});