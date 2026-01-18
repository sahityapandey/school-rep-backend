import express from "express";
import { markAttendance } from "../Controllers/attendance.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

// TEACHER only
router.post(
  "/",
  authenticate,
  authorize("TEACHER"),
  markAttendance
);

export default router;
