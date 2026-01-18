import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../utils/prisma.js";

// Admin creates parent
export const createParent = async (req, res) => {
  try {
    const { name, email, password, studentId } = req.body;

    const exists = await prisma.parent.findUnique({ where: { email } });
    if (exists) {
      return res.status(400).json({ message: "Parent already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const parent = await prisma.parent.create({
      data: {
        name,
        email,
        password: hashed,
        students: {
          connect: { id: studentId }
        }
      }
    });

    res.json({
      message: "Parent created",
      parent: {
        id: parent.id,
        name: parent.name,
        email: parent.email
      }
    });
  } catch (err) {
    console.error("CREATE PARENT ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Parent login WITH JWT (ONLY ONE VERSION)
export const parentLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const parent = await prisma.parent.findUnique({ where: { email } });
    if (!parent) {
      return res.status(404).json({ message: "Parent not found" });
    }

    const valid = await bcrypt.compare(password, parent.password);
    if (!valid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: parent.id, role: "PARENT" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      token,
      parent: {
        id: parent.id,
        name: parent.name,
        email: parent.email
      }
    });
  } catch (err) {
    console.error("PARENT LOGIN ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// Parent dashboard
export const getParentDashboard = async (req, res) => {
  try {
    const parentId = Number(req.params.id);

    const data = await prisma.parent.findUnique({
      where: { id: parentId },
      include: {
        students: {
          include: {
            class: true,
            fees: true
          }
        }
      }
    });

    res.json(data);
  } catch (err) {
    console.error("PARENT DASHBOARD ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};
