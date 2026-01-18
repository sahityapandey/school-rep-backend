import express from "express";
import { createStudent, getStudentsByClass } from "../Controllers/student.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

// ADMIN only
router.post("/", authenticate, authorize("ADMIN"), createStudent);
router.get("/class/:classId", authenticate, authorize("ADMIN"), getStudentsByClass);

export default router;
