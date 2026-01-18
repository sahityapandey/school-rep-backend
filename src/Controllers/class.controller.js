import prisma from "../utils/prisma.js";

// ADMIN creates class
export const createClass = async (req, res) => {
  try {
    const { name, teacherId } = req.body;

    if (!name || !teacherId) {
      return res.status(400).json({ message: "Name and teacherId required" });
    }

    const teacher = await prisma.user.findUnique({
      where: { id: teacherId }
    });

    if (!teacher || teacher.role !== "TEACHER") {
      return res.status(400).json({ message: "Invalid teacher" });
    }

    const newClass = await prisma.class.create({
      data: {
        name,
        teacherId
      }
    });

    res.status(201).json({
      message: "Class created successfully",
      class: newClass
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ADMIN views all classes
export const getAllClasses = async (req, res) => {
  try {
    const classes = await prisma.class.findMany({
      include: {
        teacher: {
          select: { id: true, name: true, email: true }
        }
      }
    });

    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
