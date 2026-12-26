
import mongoose from "mongoose";

import ExpenseData from "../Models/expense.js";
import BudgetData from "../Models/Budget.js";


const MONTH_NAMES = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December"
];


// --------------------------------------------------
// GET TOP SPENDING CATEGORIES
// --------------------------------------------------

export async function getTopExpenseCategories(
  userId,
  month,
  year,
  limit = 3
) {
  validatePeriod(month, year);

  if (!Number.isInteger(limit) || limit < 1 || limit > 10) {
    throw new Error("Invalid category limit.");
  }

  const { start, end } = getMonthRange(month, year);

  const categories = await ExpenseData.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        date: {
          $gte: start,
          $lt: end
        }
      }
    },
    {
      $group: {
        _id: "$category",
        totalSpent: {
          $sum: "$amount"
        },
        transactionCount: {
          $sum: 1
        }
      }
    },
    {
      $sort: {
        totalSpent: -1,
        _id: 1
      }
    },
    {
      $limit: limit
    },
    {
      $project: {
        _id: 0,
        category: "$_id",
        totalSpent: {
          $round: ["$totalSpent", 2]
        },
        transactionCount: 1
      }
    }
  ]);

  return {
    period: `${MONTH_NAMES[month - 1]} ${year}`,
    month,
    year,
    currency: "INR",
    requestedLimit: limit,
    totalCategoriesFound: categories.length,
    topCategories: categories
  };
}

// --------------------------------------------------
// 1. HELPER FUNCTIONS
// --------------------------------------------------

const round = (value) =>
  Math.round((Number(value) + Number.EPSILON) * 100) / 100;


function validatePeriod(month, year) {
  if (
    !Number.isInteger(month) ||
    month < 1 ||
    month > 12
  ) {
    throw new Error("Invalid month. Month must be between 1 and 12.");
  }

  if (
    !Number.isInteger(year) ||
    year < 1900 ||
    year > 9999
  ) {
    throw new Error("Invalid year.");
  }
}


function getMonthRange(month, year) {
  validatePeriod(month, year);

  return {
    start: new Date(Date.UTC(year, month - 1, 1)),
    end: new Date(Date.UTC(year, month, 1))
  };
}



// --------------------------------------------------
// 3. GET MONTHLY FINANCIAL DATA
// --------------------------------------------------

export async function getMonthlyFinancialData(
  userId,
  month,
  year,
  selectedCategory = null
) {
  const id = userId;

  const { start, end } = getMonthRange(month, year);

  const match = {
    userId: id,
    date: {
      $gte: start,
      $lt: end
    }
  };


  // Fetch expenses and budgets simultaneously.

  const [expenses, budgets] = await Promise.all([

    ExpenseData.aggregate([
      {
        $match: match
      },
      {
        $group: {
          _id: "$category",

          total: {
            $sum: "$amount"
          },

          count: {
            $sum: 1
          }
        }
      }
    ]),

    BudgetData.aggregate([
      {
        $match: match
      },
      {
        $group: {
          _id: null,

          total: {
            $sum: "$amount"
          },

          count: {
            $sum: 1
          }
        }
      }
    ])

  ]);


  // ------------------------------------------------
  // CATEGORY-WISE EXPENSE CALCULATION
  // ------------------------------------------------

  const categories = expenses

    .map(item => ({
      name: item._id,

      total: round(Number(item.total)),

      transactions: item.count
    }))

    .sort((a, b) => b.total - a.total);


  // ------------------------------------------------
  // TOTAL EXPENSE CALCULATION
  // ------------------------------------------------

  const totalExpenses = round(
    categories.reduce(
      (sum, item) => sum + item.total,
      0
    )
  );


  // ------------------------------------------------
  // BUDGET CALCULATION
  // ------------------------------------------------

  const hasBudget = (budgets[0]?.count ?? 0) > 0;

  const totalBudget = hasBudget
    ? round(Number(budgets[0].total))
    : null;


  const remainingBudget = hasBudget
    ? round(totalBudget - totalExpenses)
    : null;


  const budgetUsedPercent =
    hasBudget && totalBudget > 0

      ? round(
          (totalExpenses / totalBudget) * 100
        )

      : null;


  // ------------------------------------------------
  // SELECTED CATEGORY CALCULATION
  // ------------------------------------------------

  let categoryExpenses = null;

  if (
    typeof selectedCategory === "string" &&
    selectedCategory.trim()
  ) {

    const selected = categories.find(
      item =>
        String(item.name).trim().toLowerCase() ===
        selectedCategory.trim().toLowerCase()
    );

    categoryExpenses = selected
      ? selected.total
      : 0;
  }


  // ------------------------------------------------
  // RETURN VERIFIED FINANCIAL DATA
  // ------------------------------------------------

  return {

    period: `${MONTH_NAMES[month - 1]} ${year}`,

    month,
    year,

    currency: "INR",

    totalExpenses,

    totalBudget,

    remainingBudget,

    budgetUsedPercent,

    selectedCategory,

    categoryExpenses,

    categories

  };
}


// --------------------------------------------------
// 4. CATEGORY-WISE MONTHLY COMPARISON
// --------------------------------------------------

function calculateCategoryChanges(previous, current) {

  const previousMap = new Map();

  const currentMap = new Map();


  // Normalize category names to avoid case mismatches.

  for (const item of previous.categories) {

    const key = String(item.name).trim().toLowerCase();

    const existing = previousMap.get(key);

    if (existing) {
      existing.total = round(existing.total + item.total);
    } else {
      previousMap.set(key, {
        name: item.name,
        total: item.total
      });
    }
  }


  for (const item of current.categories) {

    const key = String(item.name).trim().toLowerCase();

    const existing = currentMap.get(key);

    if (existing) {
      existing.total = round(existing.total + item.total);
    } else {
      currentMap.set(key, {
        name: item.name,
        total: item.total
      });
    }
  }


  const allCategories = new Set([
    ...previousMap.keys(),
    ...currentMap.keys()
  ]);


  const changes = [];

  for (const key of allCategories) {

    const previousAmount =
      previousMap.get(key)?.total ?? 0;

    const currentAmount =
      currentMap.get(key)?.total ?? 0;

    const difference = round(
      currentAmount - previousAmount
    );


    changes.push({

      category:
        currentMap.get(key)?.name ??
        previousMap.get(key)?.name,

      previousAmount,

      currentAmount,

      difference,

      trend:
        difference > 0
          ? "increase"
          : difference < 0
            ? "decrease"
            : "unchanged"

    });

  }


  // Biggest increases first, followed by decreases.

  return changes.sort(
    (a, b) => b.difference - a.difference
  );

}


// --------------------------------------------------
// 5. GET FINANCIAL COMPARISON
// --------------------------------------------------

export async function getFinancialComparison(
  userId,
  periods,
  category = null
) {

  if (!Array.isArray(periods) || periods.length < 2) {
    throw new Error(
      "At least two monthly periods are required for comparison."
    );
  }


  // Validate and sort periods chronologically.

  const sortedPeriods = periods.map(period => {

    if (!period) {
      throw new Error("Invalid comparison period.");
    }

    validatePeriod(period.month, period.year);

    return {
      month: period.month,
      year: period.year
    };

  }).sort(
    (a, b) =>
      (a.year - b.year) ||
      (a.month - b.month)
  );


  // Prevent duplicate periods.

  for (let i = 1; i < sortedPeriods.length; i++) {

    const previous = sortedPeriods[i - 1];
    const current = sortedPeriods[i];

    if (
      previous.month === current.month &&
      previous.year === current.year
    ) {
      throw new Error(
        "Duplicate months are not allowed in comparisons."
      );
    }

  }


  // ------------------------------------------------
  // FETCH ALL MONTHLY FINANCIAL DATA
  // ------------------------------------------------

  const monthlyData = await Promise.all(

    sortedPeriods.map(period =>
      getMonthlyFinancialData(
        userId,
        period.month,
        period.year,
        category
      )
    )

  );


  // ------------------------------------------------
  // CALCULATE MONTH-TO-MONTH DIFFERENCES
  // ------------------------------------------------

  const comparisons = [];

  for (let i = 1; i < monthlyData.length; i++) {

    const previous = monthlyData[i - 1];

    const current = monthlyData[i];


    const expenseDifference = round(
      current.totalExpenses -
      previous.totalExpenses
    );


    const budgetDifference =
      current.totalBudget !== null &&
      previous.totalBudget !== null

        ? round(
            current.totalBudget -
            previous.totalBudget
          )

        : null;


    const categoryDifference =
      category &&
      previous.categoryExpenses !== null &&
      current.categoryExpenses !== null

        ? round(
            current.categoryExpenses -
            previous.categoryExpenses
          )

        : null;


    comparisons.push({

      from: previous.period,

      to: current.period,

      previousTotalExpenses:
        previous.totalExpenses,

      currentTotalExpenses:
        current.totalExpenses,

      expenseDifference,

      expenseTrend:
        expenseDifference > 0
          ? "increase"
          : expenseDifference < 0
            ? "decrease"
            : "unchanged",


      previousBudget:
        previous.totalBudget,

      currentBudget:
        current.totalBudget,

      budgetDifference,


      selectedCategory:
        category,

      categoryDifference,


      categoryChanges:
        calculateCategoryChanges(
          previous,
          current
        )

    });

  }


  // ------------------------------------------------
  // FINAL RESPONSE
  // ------------------------------------------------

  return {

    currency: "INR",

    selectedCategory: category,

    months: monthlyData,

    comparisons

  };

}
