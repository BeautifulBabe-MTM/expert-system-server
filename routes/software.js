import express from "express";
import Software from "../models/Software.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const newSoftware = new Software(req.body);
    await newSoftware.save();
    res.json({ message: "Програму додано успішно", software: newSoftware });
  } catch (error) {
    res.status(500).json({
      message: "Помилка додавання програмного забезпечення",
      error: error.message,
    });
  }
});

router.post("/recommend", async (req, res) => {
  try {
    const { os, purpose, level, free } = req.body;

    const query = {
      ...(os && { os: { $in: [os] } }),
      ...(purpose && { purpose: { $in: [purpose] } }),
      ...(level && { suitableFor: { $in: [level] } }),
      ...(free !== "any" && { free: free === "true" }),
    };

    const results = await Software.find(query);
    res.json(results);
  } catch (error) {
    res.status(500).json({
      message: "Помилка отримання рекомендацій",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const all = await Software.find().sort({ createdAt: -1 });
    res.json(all);
  } catch (error) {
    res.status(500).json({
      message: "Помилка отримання списку ПЗ",
      error: error.message,
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const software = await Software.findById(req.params.id);
    if (!software)
      return res.status(404).json({ message: "ПЗ не знайдено" });
    res.json(software);
  } catch (error) {
    res.status(500).json({
      message: "Помилка отримання ПЗ",
      error: error.message,
    });
  }
});

router.put("/:id", auth, async (req, res) => {
  try {
    const updated = await Software.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated)
      return res.status(404).json({ message: "ПЗ не знайдено" });
    res.json({ message: "ПЗ оновлено успішно", software: updated });
  } catch (error) {
    res.status(500).json({
      message: "Помилка оновлення ПЗ",
      error: error.message,
    });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const deleted = await Software.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "ПЗ не знайдено" });
    res.json({ message: "ПЗ видалено успішно" });
  } catch (error) {
    res.status(500).json({
      message: "Помилка видалення ПЗ",
      error: error.message,
    });
  }
});

export default router;
