import express from "express";

import {
  chatWithAI
} from "../Controller/chatbotController.js";

// Replace with your existing authentication middleware
import { protect } from "../Middleware/authMiddleware.js";

const router = express.Router();

router.post( "/chat",protect,chatWithAI);

export default router;