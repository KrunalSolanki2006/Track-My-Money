import mongoose from "mongoose";
import Expense from "../Models/expense.js";

// ======================================================
// Get Current Month Date Range (default fallback)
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
// Resolve date range — accepts optional dateRange param
// Falls back to current month if not provided.
// ======================================================

const resolveRange = (dateRange) => {
  if (dateRange && dateRange.startDate && dateRange.endDate) {
    return {
      firstDay: new Date(dateRange.startDate),
      lastDay: new Date(dateRange.endDate),
    };
  }
  return getCurrentMonthRange();
};

// ======================================================
// Monthly Summary
// @param {string} userId
// @param {Object|null} dateRange  — { startDate, endDate }
// ======================================================

export const getMonthlySummary = async (userId, dateRange = null) => {
  const { firstDay, lastDay } = resolveRange(dateRange);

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

  // Days elapsed in period (at least 1)
  const daysInPeriod = Math.max(
    1,
    Math.ceil(
      (Math.min(lastDay, new Date()) - firstDay) / (1000 * 60 * 60 * 24)
    )
  );

  const averageDailySpending = Number(
    (totalSpending / daysInPeriod).toFixed(2)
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
// @param {string} userId
// @param {Object|null} dateRange  — { startDate, endDate }
// ======================================================

export const getCategoryBreakdown = async (userId, dateRange = null) => {
  const { firstDay, lastDay } = resolveRange(dateRange);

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
// @param {string} userId
// @param {Object|null} dateRange  — { startDate, endDate }
// ======================================================

export const getDailyTrend = async (userId, dateRange = null) => {
  const { firstDay, lastDay } = resolveRange(dateRange);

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
// @param {string} userId
// @param {Object|null} dateRange  — if provided, compare that
//                                   month vs its previous month.
//                                   Default: current vs previous.
// ======================================================

export const compareMonths = async (userId, dateRange = null) => {
  const now = new Date();

  let currentStart, currentEnd;

  if (dateRange && dateRange.startDate) {
    currentStart = new Date(dateRange.startDate);
    currentEnd = new Date(dateRange.endDate);
  } else {
    currentStart = new Date(now.getFullYear(), now.getMonth(), 1);
    currentEnd = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
      23,
      59,
      59,
      999
    );
  }

  // Previous month relative to the resolved current period
  const previousStart = new Date(
    currentStart.getFullYear(),
    currentStart.getMonth() - 1,
    1
  );

  const previousEnd = new Date(
    currentStart.getFullYear(),
    currentStart.getMonth(),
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