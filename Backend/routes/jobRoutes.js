const express = require("express");
const router = express.Router();

const { createJob, getJobs } = require("../controllers/jobController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// Public route
router.get("/", getJobs);

// Protected (only recruiter)
router.post("/", protect, authorizeRoles("recruiter"), createJob);

module.exports = router;