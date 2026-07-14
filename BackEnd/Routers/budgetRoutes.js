import express from "express";
import {
  addBudget,
  getBudgetData,
  updateBudget,
  getCustomBudgetdata,
  postselctedMonthDataBudget

} from "../Controller/budgetController.js";


const budgetRoutes = express.Router();

budgetRoutes.get("/:startYear/:startMonth", getBudgetData);
budgetRoutes.get("/range/:startDate/:endDate", getCustomBudgetdata);
budgetRoutes.post("/selectedMonth", postselctedMonthDataBudget);
budgetRoutes.post("/", addBudget);
budgetRoutes.put("/:id", updateBudget);

export default budgetRoutes;

/**
import {selctedMonthDataExpenseHandler} from "../../Services/ExpenseService/ExpenseServices"
import { selctedMonthDataBudgetHandler} from "../../Services/BudgetService/BudgetServices"; */