import express from "express";
import {
  addExpense,
  getExpenseData,
  updateExpense,
  deleteExpense,
  getExpenseYearData,
  getCustomExpensedata,
  postselctedMonthDataExpense
} from "../Controller/expenseController.js";



const expenseRoutes = express.Router();

expenseRoutes.get("/:startYear/:startMonth", getExpenseData);
expenseRoutes.get("/range/:startDate/:endDate", getCustomExpensedata);
expenseRoutes.post("/selectedMonth", postselctedMonthDataExpense);
expenseRoutes.get("/:startYear", getExpenseYearData);
expenseRoutes.post("/", addExpense);
expenseRoutes.put("/:id", updateExpense);
expenseRoutes.delete("/:id", deleteExpense);

export default expenseRoutes;
