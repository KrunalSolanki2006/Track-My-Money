import express from "express";
import {
  addBudget,
  getBudgetData,
  updateBudget,
  getCustomBudgetdata,
  postselctedMonthDataBudget

} from "../Controller/budgetController.js";


import { protect } from "../Middleware/authMiddleware.js";

const budgetRoutes = express.Router();

budgetRoutes.get("/:startYear/:startMonth",protect, getBudgetData);
budgetRoutes.get("/range/:startDate/:endDate",protect, getCustomBudgetdata);
budgetRoutes.post("/selectedMonth",protect, postselctedMonthDataBudget);
budgetRoutes.post("/",protect,addBudget);
budgetRoutes.put("/:id",protect, updateBudget);

export default budgetRoutes;

/**
import {selctedMonthDataExpenseHandler} from "../../Services/ExpenseService/ExpenseServices"
import { selctedMonthDataBudgetHandler} from "../../Services/BudgetService/BudgetServices"; */