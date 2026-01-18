import prisma from "../utils/prisma.js";

// ADMIN adds student to a class
export const createStudent = async (req, res) => {
  try {
    const { name, classId } = req.body;

    if (!name || !classId) {
      return res.status(400).json({ message: "Name and classId required" });
    }

    const classExists = await prisma.class.findUnique({
      where: { id: classId }
    });

    if (!classExists) {
      return res.status(400).json({ message: "Invalid class" });
    }

    const student = await prisma.student.create({
      data: {
        name,
        classId
      }
    });

    res.status(201).json({
      message: "Student created successfully",
      student
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ADMIN gets students by class
export const getStudentsByClass = async (req, res) => {
  try {
    const classId = Number(req.params.classId);

    const students = await prisma.student.findMany({
      where: { classId }
    });

    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
