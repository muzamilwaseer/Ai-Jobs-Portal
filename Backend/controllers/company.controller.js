import { Company } from "../models/company.model.js";
import cloudinary from "../config/cloudinary.js";
import getDataUri from "../utils/datauri.js";
 
// Register Company
export const registerCompany = async (req, res) => {
  try {
    const { companyName } = req.body;
    if (!companyName) return res.status(400).json({ message: "Company name required hai", success: false });
 
    let company = await Company.findOne({ name: companyName });
    if (company) return res.status(400).json({ message: "Yeh company pehle se registered hai", success: false });
 
    company = await Company.create({ name: companyName, userId: req.id });
    return res.status(201).json({ message: "Company registered ho gayi!", company, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};
 
// Get My Companies
export const getCompany = async (req, res) => {
  try {
    const companies = await Company.find({ userId: req.id });
    return res.status(200).json({ companies, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};
 
// Get Company By ID
export const getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ message: "Company nahi mili", success: false });
    return res.status(200).json({ company, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};
 
// Update Company
export const updateCompany = async (req, res) => {
  try {
    const { name, description, website, location } = req.body;
    let logo;
    if (req.file) {
      const fileUri = getDataUri(req.file);
      const cloudRes = await cloudinary.uploader.upload(fileUri.content);
      logo = cloudRes.secure_url;
    }
    const updateData = { name, description, website, location, ...(logo && { logo }) };
    const company = await Company.findByIdAndUpdate(req.params.id, updateData, { new: true });
    return res.status(200).json({ message: "Company update ho gayi!", company, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", success: false });
  }
};