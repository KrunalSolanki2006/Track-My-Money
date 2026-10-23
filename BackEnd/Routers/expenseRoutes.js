import express from "express";
import {
  addExpense,
  getExpenseData,
  updateExpense,
  deleteExpense,
  getExpenseYearData,
  getCustomExpensedata,
  postselctedMonthDataExpense,
} from "../Controller/expenseController.js";

import {
  getExpenseInsights
} from "../Controller/insightController.js";


import { protect } from "../Middleware/authMiddleware.js";


const expenseRoutes = express.Router();

expenseRoutes.get("/:startYear/:startMonth",protect, getExpenseData);
expenseRoutes.get("/range/:startDate/:endDate",protect, getCustomExpensedata);
expenseRoutes.post("/selectedMonth", protect,postselctedMonthDataExpense);
expenseRoutes.get("/:startYear",protect, getExpenseYearData);
expenseRoutes.post("/",protect, addExpense);
expenseRoutes.put("/:id",protect, updateExpense);
expenseRoutes.delete("/:id",protect, deleteExpense);
expenseRoutes.post("/insights",protect,getExpenseInsights);

export default expenseRoutes;
