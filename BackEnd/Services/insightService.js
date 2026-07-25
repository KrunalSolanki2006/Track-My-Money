import mongoose from "mongoose";
import Expense from "../Models/expense.js";

// ======================================================
// Get Current Month Date Range
// ======================================================

const getCurrentMonthRange = () => {
  const now = new Date();

  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);

  const lastDay = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    0,
    23,
    59,
    59,
    999
  );

  return { firstDay, lastDay };
};

// ======================================================
// Monthly Summary
// ======================================================

export const getMonthlySummary = async (userId) => {
  const { firstDay, lastDay } = getCurrentMonthRange();

  const expenses = await Expense.find({
    userId,
    date: {
      $gte: firstDay,
      $lte: lastDay,
    },
  });

  if (expenses.length === 0) {
    return {
      totalSpending: 0,
      totalTransactions: 0,
      averageDailySpending: 0,
      highestExpense: null,
      lowestExpense: null,
      highestCategory: null,
      lowestCategory: null,
      paymentBreakdown: {},
      mostExpensiveDay: null,
      leastExpensiveDay: null,
    };
  }

  const totalSpending = expenses.reduce((sum, e) => sum + e.amount, 0);

  const totalTransactions = expenses.length;

  const averageDailySpending = Number(
    (totalSpending / new Date().getDate()).toFixed(2)
  );

  const highestExpense = expenses.reduce((a, b) =>
    a.amount > b.amount ? a : b
  );

  const lowestExpense = expenses.reduce((a, b) =>
    a.amount < b.amount ? a : b
  );

  const categoryMap = {};

  expenses.forEach((expense) => {
    categoryMap[expense.category] =
      (categoryMap[expense.category] || 0) + expense.amount;
  });

  let highestCategory = null;
  let lowestCategory = null;

  let highest = -Infinity;
  let lowest = Infinity;

  for (const category in categoryMap) {
    if (categoryMap[category] > highest) {
      highest = categoryMap[category];
      highestCategory = {
        category,
        amount: highest,
      };
    }

    if (categoryMap[category] < lowest) {
      lowest = categoryMap[category];
      lowestCategory = {
        category,
        amount: lowest,
      };
    }
  }

  const paymentBreakdown = {};

  expenses.forEach((expense) => {
    paymentBreakdown[expense.paymentMethod] =
      (paymentBreakdown[expense.paymentMethod] || 0) + 1;
  });

  Object.keys(paymentBreakdown).forEach((method) => {
    paymentBreakdown[method] = Number(
      (
        (paymentBreakdown[method] / totalTransactions) *
        100
      ).toFixed(2)
    );
  });

  const dailyTotals = {};

  expenses.forEach((expense) => {
    const key = expense.date.toISOString().split("T")[0];

    dailyTotals[key] = (dailyTotals[key] || 0) + expense.amount;
  });

  let maxDay = null;
  let minDay = null;

  let max = -Infinity;
  let min = Infinity;

  for (const day in dailyTotals) {
    if (dailyTotals[day] > max) {
      max = dailyTotals[day];
      maxDay = {
        date: day,
        amount: max,
      };
    }

    if (dailyTotals[day] < min) {
      min = dailyTotals[day];
      minDay = {
        date: day,
        amount: min,
      };
    }
  }

  return {
    totalSpending,
    totalTransactions,
    averageDailySpending,
    highestExpense,
    lowestExpense,
    highestCategory,
    lowestCategory,
    paymentBreakdown,
    mostExpensiveDay: maxDay,
    leastExpensiveDay: minDay,
  };
};

// ======================================================
// Category Breakdown
// ======================================================

export const getCategoryBreakdown = async (userId) => {
  const { firstDay, lastDay } = getCurrentMonthRange();

  return await Expense.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        date: {
          $gte: firstDay,
          $lte: lastDay,
        },
      },
    },
    {
      $group: {
        _id: "$category",
        total: {
          $sum: "$amount",
        },
      },
    },
    {
      $sort: {
        total: -1,
      },
    },
  ]);
};

// ======================================================
// Daily Trend
// ======================================================

export const getDailyTrend = async (userId) => {
  const { firstDay, lastDay } = getCurrentMonthRange();

  return await Expense.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        date: {
          $gte: firstDay,
          $lte: lastDay,
        },
      },
    },
    {
      $group: {
        _id: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$date",
          },
        },
        amount: {
          $sum: "$amount",
        },
      },
    },
    {
      $sort: {
        _id: 1,
      },
    },
  ]);
};

// ======================================================
// Compare Months
// ======================================================

export const compareMonths = async (userId) => {
  const now = new Date();

  const currentStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const currentEnd = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    0,
    23,
    59,
    59,
    999
  );

  const previousStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);

  const previousEnd = new Date(
    now.getFullYear(),
    now.getMonth(),
    0,
    23,
    59,
    59,
    999
  );

  const current = await Expense.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        date: {
          $gte: currentStart,
          $lte: currentEnd,
        },
      },
    },
    {
      $group: {
        _id: null,
        total: {
          $sum: "$amount",
        },
      },
    },
  ]);

  const previous = await Expense.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        date: {
          $gte: previousStart,
          $lte: previousEnd,
        },
      },
    },
    {
      $group: {
        _id: null,
        total: {
          $sum: "$amount",
        },
      },
    },
  ]);

  const currentTotal = current[0]?.total || 0;
  const previousTotal = previous[0]?.total || 0;

  const difference = currentTotal - previousTotal;

  const percentage =
    previousTotal === 0
      ? 100
      : Number(((difference / previousTotal) * 100).toFixed(2));

  return {
    currentMonth: currentTotal,
    previousMonth: previousTotal,
    difference,
    percentage,
  };
};