import Category from "../models/Category.js";

// Get all categories
export const getAll = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// GET category by ID
export const getById = async (req, res) => {
  const { id } = req.params;

  try {
    const category = await Category.findById(id);
    if (!category) return res.status(404).json({ message: "Category tidak ditemukan" });

    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create category
export const create = async (req, res) => {
  const { name } = req.body;
  try {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    const exists = await Category.findOne({ slug });
    if (exists) return res.status(400).json({ message: "Category sudah ada" });

    const category = await Category.create({ name, slug });
    res.status(201).json({ message: "Category berhasil dibuat", category });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update category
export const update = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  try {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    const category = await Category.findByIdAndUpdate(
      id,
      { name, slug },
      { new: true }
    );

    if (!category) return res.status(404).json({ message: "Category tidak ditemukan" });

    res.json({ message: "Category berhasil diupdate", category });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete category
export const remove = async (req, res) => {
  const { id } = req.params;
  try {
    const category = await Category.findByIdAndDelete(id);
    if (!category) return res.status(404).json({ message: "Category tidak ditemukan" });

    res.json({ message: "Category berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
