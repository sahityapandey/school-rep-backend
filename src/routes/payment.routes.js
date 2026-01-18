import express from "express";
import { payFee } from "../Controllers/payment.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Parent only
router.post(
  "/pay",
  authenticate,
  authorize("PARENT"),
  payFee
);

export default router;
