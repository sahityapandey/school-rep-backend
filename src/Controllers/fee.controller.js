import prisma from "../utils/prisma.js";

// Admin adds fee
export const addFee = async (req, res) => {
  try {
    const { studentId, amount, dueDate } = req.body;

    const student = await prisma.student.findUnique({
      where: { id: studentId }
    });

    if (!student) {
      return res.status(400).json({ message: "Invalid student" });
    }

    const fee = await prisma.fee.create({
      data: {
        studentId,
        amount,
        dueDate: new Date(dueDate)
      }
    });

    res.json({ message: "Fee added", fee });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// View student fees
export const getStudentFees = async (req, res) => {
  try {
    const studentId = Number(req.params.studentId);

    const fees = await prisma.fee.findMany({
      where: { studentId }
    });

    res.json(fees);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// Mark fee as paid
export const payFee = async (req, res) => {
  try {
    const feeId = Number(req.params.id);

    const fee = await prisma.fee.update({
      where: { id: feeId },
      data: { status: "PAID" }
    });

    res.json({ message: "Payment successful", fee });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};
