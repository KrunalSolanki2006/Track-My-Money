import mongoose from "mongoose";
import ExpenseData from "../Models/expense.js";
import BudgetData from "../Models/Budget.js";

/* ---------------- MONTH LABELS ---------------- */

const monthsShort = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/* ---------------- DATE HELPERS ---------------- */

const getDateRangeForMonth = (month, year) => {
  const start = new Date(year, month - 1, 1);
  start.setHours(0, 0, 0, 0);

  const end = new Date(year, month, 0);
  end.setHours(23, 59, 59, 999);

  return { start, end };
};

const getDateRangeForMonthRange = (startMonth, endMonth, year) => {
  const start = new Date(year, startMonth - 1, 1);
  start.setHours(0, 0, 0, 0);

  const end = new Date(year, endMonth, 0);
  end.setHours(23, 59, 59, 999);

  return { start, end };
};

const getSameRangeLastYear = (start, end) => {
  const s = new Date(start);
  const e = new Date(end);

  s.setFullYear(s.getFullYear() - 1);
  s.setHours(0, 0, 0, 0);

  e.setFullYear(e.getFullYear() - 1);
  e.setHours(23, 59, 59, 999);

  return { start: s, end: e };
};

/* ---------------- INSIGHT CALCULATOR ---------------- */

const calculateInsight = (current, previous) => {
  if (previous === 0 || previous === null || previous === undefined) {
    return { available: false };
  }

  const diff = current - previous;

  return {
    available: true,
    trend: diff > 0 ? "increase" : "decrease",
    difference: Math.abs(Number(diff.toFixed(2))),
  };
};

/* ---------------- DATABASE HELPERS ---------------- */

const getExpenseTotal = async (userId, start, end) => {
  const result = await ExpenseData.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        date: { $gte: start, $lte: end },
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: "$amount" },
      },
    },
  ]);

  return Number(result[0]?.total || 0);
};

const getBudgetTotal = async (userId, start, end) => {
  const result = await BudgetData.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        date: { $gte: start, $lte: end },
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: "$amount" },
      },
    },
  ]);

  return Number(result[0]?.total || 0);
};

const getCategoryTotals = async (userId, start, end) => {
  return ExpenseData.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        date: { $gte: start, $lte: end },
      },
    },
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" },
      },
    },
  ]);
};

/* ---------------- MAIN CONTROLLER ---------------- */

export const getExpenseInsights = async (req, res) => {
  try {
    const userId = req.user._id;

    if (!userId) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const { type, month, year, startMonth, endMonth, startDate, endDate } =
      req.body;

    let currentRange;
    let previousRange;
    let comparisonLabel;

    /* ---------- SINGLE MONTH ---------- */

    if (type === "single-month") {
      currentRange = getDateRangeForMonth(month, year);

      const prevMonth = month === 1 ? 12 : month - 1;
      const prevYear = month === 1 ? year - 1 : year;

      previousRange = getDateRangeForMonth(prevMonth, prevYear);

      comparisonLabel = `${monthsShort[prevMonth - 1]} ${prevYear}`;
    } else if (type === "random-month-range") {

    /* ---------- RANDOM MONTH RANGE ---------- */
      currentRange = getDateRangeForMonthRange(startMonth, endMonth, year);

      previousRange = getDateRangeForMonthRange(startMonth, endMonth, year - 1);

      comparisonLabel = `${monthsShort[startMonth - 1]}-${
        monthsShort[endMonth - 1]
      } ${year - 1}`;
    } else if (type === "custom-range") {

    /* ---------- CUSTOM RANGE ---------- */
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);

      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);

      currentRange = { start, end };

      previousRange = getSameRangeLastYear(startDate, endDate);

      comparisonLabel = "the same period last year";
    } else {

    /* ---------- INVALID TYPE ---------- */
      return res.status(400).json({
        message: "Invalid insight type",
      });
    }

    /* ---------- CURRENT PERIOD ---------- */

    const currentTotalSpent = await getExpenseTotal(
      userId,
      currentRange.start,
      currentRange.end,
    );

    const currentBudgetTotal = await getBudgetTotal(
      userId,
      currentRange.start,
      currentRange.end,
    );

    const currentRemaining = currentBudgetTotal - currentTotalSpent;

    const currentDays =
      Math.ceil(
        (currentRange.end - currentRange.start) / (1000 * 60 * 60 * 24),
      ) + 1;

    const currentDailyAverage =
      currentDays > 0 ? currentTotalSpent / currentDays : 0;

    /* ---------- PREVIOUS PERIOD ---------- */

    const previousTotalSpent = await getExpenseTotal(
      userId,
      previousRange.start,
      previousRange.end,
    );

    const previousBudgetTotal = await getBudgetTotal(
      userId,
      previousRange.start,
      previousRange.end,
    );

    const previousRemaining = previousBudgetTotal - previousTotalSpent;

    const previousDays =
      Math.ceil(
        (previousRange.end - previousRange.start) / (1000 * 60 * 60 * 24),
      ) + 1;

    const previousDailyAverage =
      previousDays > 0 ? previousTotalSpent / previousDays : 0;

    /* ---------- CATEGORY INSIGHTS ---------- */

    const currentCategories = await getCategoryTotals(
      userId,
      currentRange.start,
      currentRange.end,
    );

    const previousCategories = await getCategoryTotals(
      userId,
      previousRange.start,
      previousRange.end,
    );

    const previousMap = {};

    previousCategories.forEach((item) => {
      previousMap[item._id] = item.total;
    });

    const categoryInsights = currentCategories.map((item) => {
      const previousValue = previousMap[item._id] || 0;

      return {
        category: item._id,
        ...calculateInsight(item.total, previousValue),
      };
    });

    /* ---------- RESPONSE ---------- */

    return res.status(200).json({
      comparisonLabel,

      summaryInsights: {
        totalBudget: calculateInsight(currentBudgetTotal, previousBudgetTotal),

        totalSpent: calculateInsight(currentTotalSpent, previousTotalSpent),

        totalRemaining: calculateInsight(currentRemaining, previousRemaining),

        dailyAverage: calculateInsight(
          currentDailyAverage,
          previousDailyAverage,
        ),
      },

      categoryInsights,
    });
  } catch (error) {
    console.error("Insight Error:", error);

    return res.status(500).json({
      message: "Failed to generate insights",
    });
  }
};
