import express from "express";
import {
 getSavingsReport
} from "../Controller/SavingController.js";

import {
  addGoal,
  updateGoal,
  deleteGoal,
  getAllGoalData

} from "../Controller/GoalController.js";


import { protect } from "../Middleware/authMiddleware.js";

const SavingRoutes = express.Router();

SavingRoutes.get("/",protect, getSavingsReport);
SavingRoutes.get("/AllGoalData",protect, getAllGoalData);
SavingRoutes.post("/", protect,addGoal);
SavingRoutes.put("/:id",protect, updateGoal);
SavingRoutes.delete("/:id",protect, deleteGoal);

export default SavingRoutes;
