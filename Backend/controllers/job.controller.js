import { Job } from "../models/job.model.js";
 
// Post Job (Recruiter only)
export const postJob = async (req, res) => {
  try {
    const { title, description, requirements, salary, location, jobType, experienceLevel, position, companyId } = req.body;
    if (!title || !description || !salary || !location || !jobType || !companyId) {
      return res.status(400).json({ message: "Sab fields required hain", success: false });
    }
    const job = await Job.create({
      title,
      description,
      requirements: requirements.split(","),
      salary: Number(salary),
      location,
      jobType,
      experienceLevel,
      position,
      company: companyId,
      created_by: req.id
    });
    return res.status(201).json({ message: "Job post ho gayi!", job, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};
 
// Get All Jobs (with keyword filter)
export const getAllJobs = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";
    const query = {
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } }
      ]
    };
    const jobs = await Job.find(query).populate("company").sort({ createdAt: -1 });
    return res.status(200).json({ jobs, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};
 
// Get Job By ID
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("applications");
    if (!job) return res.status(404).json({ message: "Job nahi mili", success: false });
    return res.status(200).json({ job, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};
 
// Get Admin Jobs (Recruiter ki posted jobs)
export const getAdminJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ created_by: req.id }).populate("company").sort({ createdAt: -1 });
    return res.status(200).json({ jobs, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};
 