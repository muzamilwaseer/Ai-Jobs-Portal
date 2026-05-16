import express from "express";
import {
  register,
  login,
  logout,
  updateProfile
} from "../controllers/user.controller.js";
import isAuthenticated from "../middlewares/auth.middleware.js";
import { singleUpload } from "../middlewares/multer.middleware.js";

const router = express.Router();

// Public routes — koi bhi access kar sakta hai
router.route("/register").post(singleUpload, register);
router.route("/login").post(login);
router.route("/logout").get(logout);

// Protected route — sirf logged-in user access kar sakta hai
router.route("/profile/update").put(isAuthenticated, singleUpload, updateProfile);

export default router;