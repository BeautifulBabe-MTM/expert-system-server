import express from "express";
import Software from "../models/Software.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
    const newSoftware = new Software(req.body);
    await newSoftware.save();
    res.json({ message: "Програму додано успішно" });
});

router.post("/recommend", async (req, res) => {
    try {
        const { os, purpose, level, free } = req.body;

        const query = {
            os: { $in: [os] },
            purpose: { $in: [purpose] },
            suitableFor: { $in: [level] },
            ...(free !== "any" && { free: free === "true" })
        };

        const results = await Software.find(query);
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: "Помилка отримання рекомендацій", error });
    }
});

router.post("/add", async (req, res) => {
    try {
        const newSoftware = new Software(req.body);
        await newSoftware.save();
        res.json({ message: "Програмне забезпечення додано", data: newSoftware });
    } catch (error) {
        res.status(500).json({ message: "Помилка додавання програмного забезпечення", error });
    }
});


export default router;
