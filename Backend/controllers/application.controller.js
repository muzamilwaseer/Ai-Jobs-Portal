import { Application } from "../models/application.model.js";
import { Job } from "../models/job.model.js";

export const applyJob = async (req, res) => {
  try {
    const userId = req.id;
    const jobId = req.params.id;
    if (!jobId) return res.status(400).json({ message: "Job ID required hai", success: false });
    const existingApplication = await Application.findOne({ job: jobId, applicant: userId });
    if (existingApplication) return res.status(400).json({ message: "Aap pehle se apply kar chuke hain", success: false });
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: "Job nahi mili", success: false });
    const application = await Application.create({ job: jobId, applicant: userId });
    job.applications.push(application._id);
    await job.save();
    return res.status(201).json({ message: "Job apply ho gayi!", success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

export const getAppliedJobs = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.id })
      .sort({ createdAt: -1 })
      .populate({ path: "job", populate: { path: "company" } });
    return res.status(200).json({ applications, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

export const getApplicants = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate({
      path: "applications",
      populate: { path: "applicant" }
    });
    if (!job) return res.status(404).json({ message: "Job nahi mili", success: false });
    return res.status(200).json({ job, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};

export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: "Application nahi mili", success: false });
    application.status = status.toLowerCase();
    await application.save();
    return res.status(200).json({ message: "Status update ho gaya", success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};