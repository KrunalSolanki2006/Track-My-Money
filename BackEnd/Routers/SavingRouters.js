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


const SavingRoutes = express.Router();

SavingRoutes.get("/", getSavingsReport);
SavingRoutes.get("/AllGoalData", getAllGoalData);
SavingRoutes.post("/", addGoal);
SavingRoutes.put("/:id", updateGoal);
SavingRoutes.delete("/:id", deleteGoal);

export default SavingRoutes;
