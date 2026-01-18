import express from "express";
import { createParent, parentLogin, getParentDashboard } from "../Controllers/parent.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, authorize("ADMIN"), createParent);
router.post("/login", parentLogin);
router.get("/:id", authenticate, getParentDashboard);

export default router;
