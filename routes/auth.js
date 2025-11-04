import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import auth from "../middleware/auth.js";
const router = express.Router();

router.get("/me", auth, (req, res) => {
    // req.user содержит { id, isAdmin, iat, exp }
    res.json({
        message: "Дані користувача",
        user: req.user,
    });
});

router.get("/admin", auth, (req, res) => {
    if (!req.user.isAdmin) {
        return res.status(403).json({ error: "Доступ лише для адміністратора" });
    }
    res.json({ secret: "Адмінська інформація" });
});

// регистрация
router.post("/register", async (req, res) => {
    const { email, password, isAdmin } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ email, password: hashed, isAdmin });
    await user.save();
    res.json({ message: "Користувач створений" });
});

// вхід
// вхід
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "Користувача не знайдено" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: "Невірний пароль" });

    const token = jwt.sign(
        { id: user._id, isAdmin: user.isAdmin },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    res.json({
        token,
        user: {
            email: user.email,
            isAdmin: user.isAdmin,
        },
    });
});


export default router;
