import express from "express";
import {
  getDailyReport,
  getStudentReport,
  getMonthlyReport
} from "../Controllers/report.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/daily", authenticate, getDailyReport);
router.get("/student/:studentId", authenticate, getStudentReport);
router.get("/monthly", authenticate, getMonthlyReport);

export default router;

import { authorize } from "../middlewares/auth.middleware.js";
import {
  getParentStudentAttendance,
  getParentMonthlyAttendance
} from "../Controllers/report.controller.js";

// Parent routes
router.get(
  "/parent/student/:studentId",
  authenticate,
  authorize("PARENT"),
  getParentStudentAttendance
);

router.get(
  "/parent/monthly",
  authenticate,
  authorize("PARENT"),
  getParentMonthlyAttendance
);
