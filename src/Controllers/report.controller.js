import prisma from "../utils/prisma.js";

// Get daily attendance for a class
export const getDailyReport = async (req, res) => {
  try {
    const { classId, date } = req.query;

    if (!classId || !date) {
      return res.status(400).json({ message: "classId and date required" });
    }

    const records = await prisma.attendance.findMany({
      where: {
        classId: Number(classId),
        date: new Date(date)
      },
      include: {
        student: {
          select: { id: true, name: true }
        }
      }
    });

    res.json(records);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Student attendance history
export const getStudentReport = async (req, res) => {
  try {
    const studentId = Number(req.params.studentId);

    const records = await prisma.attendance.findMany({
      where: { studentId },
      orderBy: { date: "asc" }
    });

    res.json(records);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// Monthly attendance percentage
export const getMonthlyReport = async (req, res) => {
  try {
    const { studentId, month, year } = req.query;

    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0);

    const total = await prisma.attendance.count({
      where: {
        studentId: Number(studentId),
        date: { gte: start, lte: end }
      }
    });

    const present = await prisma.attendance.count({
      where: {
        studentId: Number(studentId),
        status: "PRESENT",
        date: { gte: start, lte: end }
      }
    });

    const percentage = total === 0 ? 0 : ((present / total) * 100).toFixed(2);

    res.json({ total, present, percentage });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

// Parent views attendance of their child
export const getParentStudentAttendance = async (req, res) => {
  try {
    const parentId = req.user.id;
    const studentId = Number(req.params.studentId);

    // Verify student belongs to parent
    const student = await prisma.student.findFirst({
      where: {
        id: studentId,
        parentId
      }
    });

    if (!student) {
      return res.status(403).json({ message: "Access denied" });
    }

    const attendance = await prisma.attendance.findMany({
      where: { studentId },
      orderBy: { date: "asc" }
    });

    res.json(attendance);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Parent monthly attendance percentage
export const getParentMonthlyAttendance = async (req, res) => {
  try {
    const parentId = req.user.id;
    const { studentId, month, year } = req.query;

    const student = await prisma.student.findFirst({
      where: {
        id: Number(studentId),
        parentId
      }
    });

    if (!student) {
      return res.status(403).json({ message: "Access denied" });
    }

    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0);

    const total = await prisma.attendance.count({
      where: {
        studentId: Number(studentId),
        date: { gte: start, lte: end }
      }
    });

    const present = await prisma.attendance.count({
      where: {
        studentId: Number(studentId),
        status: "PRESENT",
        date: { gte: start, lte: end }
      }
    });

    const percentage = total === 0 ? 0 : ((present / total) * 100).toFixed(2);

    res.json({ total, present, percentage });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};
