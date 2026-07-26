import Account from "../Models/Account.js";

import {
    getMonthlySummary,
    getCategoryBreakdown,
    getDailyTrend,
    compareMonths
} from "./insightService.js";

import {
    generateCategoryChart,
    generateDailyTrendChart,
    generateComparisonChart
} from "./chartService.js";

// ======================================================
// Generate Monthly Report
// @param {string} userId
// @param {Object|null} dateRange — { startDate, endDate, label }
//   If null, defaults to current month (backwards compatible).
// ======================================================

export const generateMonthlyReport = async (userId, dateRange = null) => {

  // ==========================
  // Get User
  // ==========================

  const user = await Account.findById(userId).select("name email");

  if (!user) {
    throw new Error("User not found.");
  }

  // ==========================
  // Resolve Report Label
  // ==========================

  const now = new Date();

  // Use the label from dateRange if provided; otherwise current month
  const reportMonth = dateRange?.label
    || now.toLocaleString("en-IN", {
        month: "long",
        year: "numeric",
      });

  // ==========================
  // Generate Date
  // ==========================

  const generatedAt = now.toLocaleString("en-IN");

  // ==========================
  // Fetch Analytics (date-aware)
  // ==========================

  const summary = await getMonthlySummary(userId, dateRange);

  const categoryBreakdown = await getCategoryBreakdown(userId, dateRange);

  const dailyTrend = await getDailyTrend(userId, dateRange);

  const comparison = await compareMonths(userId, dateRange);

  // ==========================
  // Health Score
  // ==========================

  const healthScore = (() => {

    let score = 100;

    if (summary.totalTransactions > 120)
        score -= 10;

    if (summary.highestExpense?.amount > 5000)
        score -= 15;

    if (summary.averageDailySpending > 1000)
        score -= 15;

    return Math.max(score, 0);

})();

  // ==========================
  // Category Percentage
  // ==========================

  const categories = categoryBreakdown.map((item) => ({

    category: item._id,

    amount: item.total,

    percentage:
      summary.totalSpending === 0
        ? 0
        : Number(
            (
              (item.total / summary.totalSpending) *
              100
            ).toFixed(2)
          ),

  }));

  // ==========================
  // Daily Trend Format
  // ==========================

  const trend = dailyTrend.map((item) => ({

    date: item._id,

    amount: item.amount,

  }));

 // ==========================
// Prepare Data
// ==========================

const paymentMethods = Object.entries(summary.paymentBreakdown || {}).map(
    ([name, percentage]) => ({
        name,
        percentage
    })
);

const formattedCategories = categories.map(item => ({
    category: item.category,
    amount: item.amount,
    percentage: item.percentage
}));

// ==========================
// Generate Charts
// ==========================

const categoryChart =
    await generateCategoryChart(formattedCategories);

const dailyTrendChart =
    await generateDailyTrendChart(trend);

const comparisonChart =
    await generateComparisonChart(
        comparison.currentMonth,
        comparison.previousMonth
    );

// ==========================
// Final Report Object
// ==========================

return {

    // User
    userName: user.name,
    email: user.email,

    // Header
    month: reportMonth,
    generatedAt,

    // Summary
    totalSpending: summary.totalSpending,
    totalTransactions: summary.totalTransactions,
    averageDaily: summary.averageDailySpending,
    healthScore,

    // Expense Details
    highestExpense: summary.highestExpense,
    lowestExpense: summary.lowestExpense,

    highestCategory: summary.highestCategory || {
    category: "-",
    amount: 0
},

lowestCategory: summary.lowestCategory || {
    category: "-",
    amount: 0
},

    mostExpensiveDay: summary.mostExpensiveDay,
    leastExpensiveDay: summary.leastExpensiveDay,

    // Analytics
    paymentMethods,
    categoryBreakdown: formattedCategories,
    dailyTrend: trend,

    // Comparison
    currentMonthSpending: comparison.currentMonth,
    previousMonthSpending: comparison.previousMonth,
    percentageChange: comparison.percentage,
    comparison,

    // Charts
    categoryChart,
    dailyTrendChart,
    comparisonChart

};

};