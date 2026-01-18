import express from "express";
import { createTeacher } from "../Controllers/teacher.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";
import { registerAdmin, login } from "../Controllers/auth.controller.js";

const router = express.Router();

router.post("/register-admin", registerAdmin);
router.post("/login", login);

// Only ADMIN can create teacher
router.post(
  "/",
  authenticate,
  authorize("ADMIN"),
  createTeacher
);

export default router;
