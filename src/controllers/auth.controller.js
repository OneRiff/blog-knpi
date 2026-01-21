import Admin from "../models/Admin.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Register admin baru
export const register = async (req, res) => {
  const { username, password } = req.body;

  try {
    const exists = await Admin.findOne({ username });
    if (exists) return res.status(400).json({ message: "Username sudah digunakan" });

    const hashed = bcrypt.hashSync(password, 10);
    const admin = await Admin.create({ username, password: hashed });

    res.status(201).json({ message: "Admin berhasil didaftarkan", admin: { id: admin._id, username: admin.username } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Login admin
export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const admin = await Admin.findOne({ username });
    if (!admin) return res.status(401).json({ message: "Admin tidak ditemukan" });

    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) return res.status(401).json({ message: "Password salah" });

    const token = jwt.sign(
      { id: admin._id, username: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Logout admin
export const logout = async (req, res) => {
  res.json({ message: "Logout berhasil. Silakan hapus token di frontend." });
};
