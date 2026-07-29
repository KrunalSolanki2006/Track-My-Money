import { executeExpenseAction } from "./expenseExecutor.js";
import { executeBudgetAction } from "./budgetExecutor.js";
import { executeInsightAction } from "./insightExecutor.js";
import { executeRecommendationAction } from "./recommendationExecutor.js";
import { executeReportAction } from "./reportExecutor.js";



export const executeActions = async (actions, userId) => {
  const results = [];


  if (!Array.isArray(actions)) {
    throw new Error("Invalid actions format.");
  }

  for (const action of actions) {
    let result;

   switch (action.type) {

    // ==========================
    // Expense Operations
    // ==========================

    case "ADD_EXPENSE":
    case "SEARCH_EXPENSE":
    case "TODAY_EXPENSES":
    case "WEEKLY_EXPENSES":
    case "MONTHLY_EXPENSES":
    case "CATEGORY_EXPENSES":

        result = await executeExpenseAction(action, userId);
        break;

    // ==========================
    // Budget Operations
    // ==========================

    case "CREATE_BUDGET":
    case "UPDATE_BUDGET":
    case "DELETE_BUDGET":
    case "BUDGET_STATUS":

        result = await executeBudgetAction(action, userId);
        break;

    // ==========================
    // Insights
    // ==========================

    case "COMPARE_MONTHS":
    case "DAILY_SPENDING_TREND":

        result = await executeInsightAction(action, userId);
        break;

    // ==========================
    // Reports
    // ==========================

    case "MONTHLY_REPORT":

        result = await executeReportAction(action, userId);
        break;

    // ==========================
    // Recommendation
    // ==========================

    case "FINANCIAL_GUIDANCE":

        result = await executeRecommendationAction(action, userId);
        break;

    // ==========================
    // Follow-up
    // ==========================

    case "ASK_FOLLOWUP":

        result = {
            success: true,
            action: "ASK_FOLLOWUP",
            question: action.question,
        };
        break;

    // ==========================
    // Unknown
    // ==========================

    default:

        result = {
            success: false,
            action: action.type,
            message: `Unsupported action: ${action.type}`,
        };
}
    results.push(result);
  }

  return results;
};