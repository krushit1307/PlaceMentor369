import express from "express";
import { verifyToken } from "../middlewares/verifyToken.js";
import { adminOnly } from "../middlewares/roleMiddleware.js";
import {
  getDashboardStats,
  getAllStudents,
  verifyStudent,
  rejectStudent,
  getAllJobs,
  approveJob,
  deleteJob
} from "../controllers/adminController.js";

const router = express.Router();

/* DASHBOARD */
router.get("/dashboard", verifyToken, adminOnly, getDashboardStats);

/* STUDENTS */
router.get("/students", verifyToken, adminOnly, getAllStudents);
router.patch("/students/:id/verify", verifyToken, adminOnly, verifyStudent);
router.patch("/students/:id/reject", verifyToken, adminOnly, rejectStudent);

/* JOBS */
router.get("/jobs", verifyToken, adminOnly, getAllJobs);
router.patch("/jobs/:id/approve", verifyToken, adminOnly, approveJob);
router.delete("/jobs/:id", verifyToken, adminOnly, deleteJob);

export default router;
