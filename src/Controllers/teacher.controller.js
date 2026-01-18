import bcrypt from "bcrypt";
import prisma from "../utils/prisma.js";

// ADMIN creates teacher
export const createTeacher = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await prisma.user.findUnique({
      where: { email }
    });

    if (exists) {
      return res.status(400).json({ message: "Teacher already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const teacher = await prisma.user.create({
      data: {
        name,
        email,
        password: hashed,
        role: "TEACHER"
      }
    });

    res.status(201).json({
      message: "Teacher created successfully",
      teacher: {
        id: teacher.id,
        name: teacher.name,
        email: teacher.email
      }
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
