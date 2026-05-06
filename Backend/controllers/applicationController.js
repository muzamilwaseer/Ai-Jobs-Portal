const Application = require("../models/Application");

// Apply for job
exports.applyJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    const alreadyApplied = await Application.findOne({
      user: req.user._id,
      job: jobId
    });

    if (alreadyApplied) {
      return res.status(400).json({ message: "Already applied" });
    }

    const application = await Application.create({
      user: req.user._id,
      job: jobId
    });

    res.status(201).json(application);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get my applications
exports.getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({ user: req.user._id })
      .populate("job");

    res.json(apps);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};