import express from "express";
import { createClass, getAllClasses } from "../Controllers/class.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

// ADMIN only
router.post("/", authenticate, authorize("ADMIN"), createClass);
router.get("/", authenticate, authorize("ADMIN"), getAllClasses);

export default router;
