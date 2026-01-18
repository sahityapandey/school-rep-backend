import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import teacherRoutes from "./routes/teacher.routes.js";
import classRoutes from "./routes/class.routes.js";
import studentRoutes from "./routes/student.routes.js";
import attendanceRoutes from "./routes/attendance.routes.js";
import reportRoutes from "./routes/report.routes.js";
import feeRoutes from "./routes/fee.routes.js";
import parentRoutes from "./routes/parent.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import receiptRoutes from "./routes/receipt.routes.js";


const app = express();

app.use((req, res, next) => { console.log("REQ:", req.method, req.url); next(); });

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("Backend running"));

app.use("/api/auth", authRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/fees", feeRoutes);
app.use("/api/parents", parentRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/receipts", receiptRoutes);

export default app;
