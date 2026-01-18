import prisma from "../utils/prisma.js";

// TEACHER marks attendance
export const markAttendance = async (req, res) => {
  try {
    const { classId, date, records } = req.body;
    const teacherId = req.user.id;

    if (!classId || !date || !records) {
      return res.status(400).json({ message: "classId, date and records required" });
    }

    // Check teacher owns this class
    const classData = await prisma.class.findUnique({
      where: { id: classId }
    });

    if (!classData || classData.teacherId !== teacherId) {
      return res.status(403).json({ message: "Not allowed for this class" });
    }

    // Prevent duplicate attendance
    const existing = await prisma.attendance.findFirst({
      where: {
        classId,
        date: new Date(date)
      }
    });

    if (existing) {
      return res.status(400).json({ message: "Attendance already marked for this date" });
    }

    // Prepare records
    const attendanceData = records.map(r => ({
      studentId: r.studentId,
      classId,
      date: new Date(date),
      status: r.status
    }));

    await prisma.attendance.createMany({
      data: attendanceData
    });

    res.json({ message: "Attendance marked successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
