import PDFDocument from "pdfkit";
import prisma from "../utils/prisma.js";

export const generateReceipt = async (req, res) => {
  try {
    const parentId = req.user.id;
    const paymentId = Number(req.params.paymentId);

    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      include: {
        fee: {
          include: {
            student: {
              include: {
                parent: true
              }
            }
          }
        }
      }
    });

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    // Ownership check
    if (payment.fee.student.parentId !== parentId) {
      return res.status(403).json({ message: "Access denied" });
    }

    const doc = new PDFDocument({ size: "A4", margin: 50 });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=Receipt_${payment.id}.pdf`
    );

    doc.pipe(res);

    /* ================= HEADER ================= */
    doc
      .fontSize(20)
      .text("ABC PUBLIC SCHOOL", { align: "center" })
      .fontSize(10)
      .text("Recognized by Govt. of India | Affiliation No: 123456", {
        align: "center"
      })
      .text("New Delhi – 110001 | Phone: 99999 99999", {
        align: "center"
      });

    doc.moveDown(2);

    doc
      .fontSize(16)
      .text("OFFICIAL PAYMENT RECEIPT", { align: "center" });

    doc.moveDown(2);

    /* ================= RECEIPT INFO ================= */
    doc.fontSize(11);
    doc.text(`Receipt No: RCP-${payment.id}`);
    doc.text(`Transaction ID: PAY-${payment.id}`);
    doc.text(`Date: ${payment.createdAt.toDateString()}`);

    doc.moveDown();

    /* ================= STUDENT INFO ================= */
    doc.text(`Student Name: ${payment.fee.student.name}`);
    doc.text(`Parent Name: ${payment.fee.student.parent.name}`);
    doc.text(`Fee Amount Paid: ₹${payment.amount}`);
    doc.text(`Payment Mode: ${payment.method}`);
    doc.text(`Payment Status: ${payment.status}`);

    doc.moveDown();

    /* ================= DECLARATION ================= */
    doc
      .fontSize(10)
      .text(
        "This is to acknowledge the receipt of the above amount towards school fees. " +
          "The payment has been received successfully and recorded in the school system.",
        { align: "justify" }
      );

    doc.moveDown(2);

    /* ================= SIGNATURE ================= */
    doc.text("Authorized Signatory", { align: "right" });
    doc.text("__________________________", { align: "right" });
    doc.text("School Office", { align: "right" });

    doc.moveDown(2);

    /* ================= FOOTER ================= */
    doc
      .fontSize(9)
      .text(
        "Note: This is a computer-generated receipt and does not require a physical signature.",
        { align: "center" }
      );

    doc.end();
  } catch (err) {
    console.error("RECEIPT ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
