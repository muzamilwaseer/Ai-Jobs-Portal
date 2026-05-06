const express = require("express");
const router = express.Router();



const {
  applyJob,
  getMyApplications
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");

// Apply
router.post("/apply", protect, applyJob);

// My applications
router.get("/me", protect, getMyApplications);

module.exports = router;