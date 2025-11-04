import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import softwareRoutes from "./routes/software.js";
import authRoutes from "./routes/auth.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/software", softwareRoutes);
app.use("/api/auth", authRoutes);

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 10000
})
    .then(() => console.log("✅ MongoDB подключена"))
    .catch((err) => console.error("❌ MongoDB ошибка подключения:", err));

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Сервер запущен на порту ${PORT}`));
