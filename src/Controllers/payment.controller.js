import prisma from "../utils/prisma.js";
import { sendWhatsApp } from "../utils/whatsapp.js";


export const payFee = async (req, res) => {
  try {
    const parentId = req.user.id;
    const { feeId, method } = req.body;

    const fee = await prisma.fee.findUnique({
      where: { id: feeId },
      include: { student: true }
    });

    if (!fee) {
      return res.status(404).json({ message: "Fee not found" });
    }

    if (fee.student.parentId !== parentId) {
      return res.status(403).json({ message: "Access denied" });
    }

    if (fee.status === "PAID") {
      return res.status(400).json({ message: "Fee already paid" });
    }

    // ✅ TRANSACTION (CRITICAL FIX)
    const result = await prisma.$transaction(async (tx) => {
      const payment = await tx.payment.create({
        data: {
          feeId: fee.id,
          amount: fee.amount,
          method,
          status: "SUCCESS"
        }
      });

      await tx.fee.update({
        where: { id: fee.id },
        data: { status: "PAID" }
      });

      return payment;
    });

    return res.json({
      message: "Payment successful",
      payment: result
    });
  } catch (err) {
    console.error("====== PAYMENT ERROR START ======");
  console.error(err);
  console.error("====== PAYMENT ERROR END ======");
  return res.status(500).json({
    message: "Server error",
    error: err.message
  });
  }
};

// Send WhatsApp notification
await sendWhatsApp(
  fee.student.parent.phone,
  `✅ Fee Payment Successful!

Student: ${fee.student.name}
Amount: ₹${fee.amount}
Payment Mode: ${method}

Thank you for your payment.
ABC Public School`
);
