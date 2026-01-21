import Article from "../models/Article.js";

// GET all articles
export const getAll = async (req, res) => {
  try {
    const articles = await Article.find()
      .populate("category")
      .sort({ createdAt: -1 });
    res.json(articles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET article by ID
export const getById = async (req, res) => {
  const { id } = req.params;
  try {
    const article = await Article.findById(id).populate("category");
    if (!article) return res.status(404).json({ message: "Article tidak ditemukan" });
    res.json(article);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE article
export const create = async (req, res) => {
  const { title, content, category, author } = req.body;
  const image = req.file ? req.file.path : null;
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  try {
    const article = await Article.create({ title, slug, content, image, category, author });
    res.status(201).json({ message: "Article berhasil dibuat", article });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE article
export const update = async (req, res) => {
  const { id } = req.params;
  const { title, content, category, author } = req.body;
  const image = req.file ? req.file.path : undefined;
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  try {
    const updateData = { title, slug, content, category, author };
    if (image) updateData.image = image;

    const article = await Article.findByIdAndUpdate(id, updateData, { new: true });
    if (!article) return res.status(404).json({ message: "Article tidak ditemukan" });

    res.json({ message: "Article berhasil diupdate", article });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE article
export const remove = async (req, res) => {
  const { id } = req.params;
  try {
    const article = await Article.findByIdAndDelete(id);
    if (!article) return res.status(404).json({ message: "Article tidak ditemukan" });
    res.json({ message: "Article berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
