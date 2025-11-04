import express from "express";
import { getRecommendations, addSoftware } from "../controllers/softwareController.js";

const router = express.Router();

router.post("/recommend", getRecommendations);
router.post("/add", addSoftware);

export default router;
