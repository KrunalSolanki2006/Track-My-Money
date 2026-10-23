import express from "express";
import { chatWithAI } from "../Controller/aiController.js";


import { protect } from "../Middleware/authMiddleware.js";

const router = express.Router();


router.post("/chat",protect, chatWithAI);

export default router;