import jwt from "jsonwebtoken";

export const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

export const parentLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const parent = await prisma.parent.findUnique({ where: { email } });
    if (!parent) return res.status(404).json({ message: "Parent not found" });

    const valid = await bcrypt.compare(password, parent.password);
    if (!valid) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: parent.id, role: "PARENT" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      parent: {
        id: parent.id,
        name: parent.name,
        email: parent.email
      }
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};
