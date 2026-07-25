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

export const generateMonthlyReport = async (userId) => {

  // ==========================
  // Get User
  // ==========================

  const user = await Account.findById(userId).select("name email");

  if (!user) {
    throw new Error("User not found.");
  }

  // ==========================
  // Fetch Analytics
  // ==========================

  const summary = await getMonthlySummary(userId);

  const categoryBreakdown = await getCategoryBreakdown(userId);

  const dailyTrend = await getDailyTrend(userId);

  const comparison = await compareMonths(userId);

  // ==========================
  // Current Month
  // ==========================

  const now = new Date();

  const reportMonth = now.toLocaleString("en-IN", {
    month: "long",
    year: "numeric",
  });

  // ==========================
  // Generate Date
  // ==========================

  const generatedAt = now.toLocaleString("en-IN");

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
  // Report
  // ==========================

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