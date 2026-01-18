import express from "express";
import { generateReceipt } from "../Controllers/receipt.controller.js";
import { authenticate, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Parent downloads receipt
router.get(
  "/:paymentId",
  authenticate,
  authorize("PARENT"),
  generateReceipt
);




export default router;
