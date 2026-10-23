import BudgetData from "../Models/Budget.js";
import ExpenseData from "../Models/expense.js";

export const getSavingsReport = async (req, res) => {
  try {
    const userId = req.user._id;

    const budgets = await BudgetData.find({ userId });
    const expenses = await ExpenseData.find({ userId });

    const monthlyData = {};

    budgets.forEach((budget) => {
      const date = new Date(budget.date);

      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
        2,
        "0",
      )}`;

      if (!monthlyData[key]) {
        monthlyData[key] = {
          budget: 0,
          expense: 0,
        };
      }

      monthlyData[key].budget += budget.amount;
    });

    expenses.forEach((expense) => {
      const date = new Date(expense.date);

      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
        2,
        "0",
      )}`;

      if (!monthlyData[key]) {
        monthlyData[key] = {
          budget: 0,
          expense: 0,
        };
      }

      monthlyData[key].expense += expense.amount;
    });

    let totalSaving = 0;

    const monthWiseSavings = Object.entries(monthlyData)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, data]) => {
        const saving = data.budget - data.expense;

        totalSaving += saving;

        return {
          month,
          budget: data.budget,
          expense: data.expense,
          saving,
        };
      });

    return res.status(200).json({
      success: true,
      totalSaving,
      monthWiseSavings,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Failed to generate savings report",
    });
  }
};
