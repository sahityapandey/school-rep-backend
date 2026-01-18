import express from "express";
import { addFee, getStudentFees, payFee } from "../Controllers/fee.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, authorize("ADMIN"), addFee);
router.get("/:studentId", authenticate, getStudentFees);
router.put("/pay/:id", authenticate, payFee);

export default router;
