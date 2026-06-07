import express from "express";
import { createJob, getJobs } from "../controllers/jobController.js";
import { verifyToken } from "../middlewares/verifyToken.js";
import { recruiterOnly } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// Recruiter creates job
router.post("/", verifyToken, recruiterOnly, createJob);

// Authenticated users can view jobs (students/recruiters/admin)
router.get("/", verifyToken, getJobs);

export default router; // ✅ ESM export
