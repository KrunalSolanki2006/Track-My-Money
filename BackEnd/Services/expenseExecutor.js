import { createExpense } from "./expenseService.js";
import { parseRelativeDate } from "../Utils/dateParser.js";

export const executeExpenseAction = async (action, userId) => {

  switch (action.type) {

    case "ADD_EXPENSE": {

      const savedExpenses = [];

      for (const expense of action.expenses) {

        const savedExpense = await createExpense({

          amount: expense.amount,

          category: expense.category,

          subCategory: expense.description,

          paymentMethod: expense.paymentMethod || "Cash",

          date: parseRelativeDate(expense.date || "today"),

          userId,

        });

        savedExpenses.push(savedExpense);
      }

      return {
        success: true,
        action: "ADD_EXPENSE",
        total: savedExpenses.length,
        expenses: savedExpenses,
      };
    }

    default:
      return {
        success: false,
        message: "Unsupported Expense Action",
      };
  }
};