import mongoose from "mongoose";
import Budget from "../Models/Budget.js";
import Expense from "../Models/expense.js";
import { resolveDateRange } from "../Utils/dateRangeResolver.js";

// ============================================================
// Helpers
// ============================================================

const fmt     = (n)       => Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 });
const fmtD    = (n)       => Number(n || 0).toFixed(2);
const safePct = (p, t)    => t > 0 ? ((p / t) * 100).toFixed(1) : "0.0";

// ============================================================
// executeBudgetAction
// ============================================================

export const executeBudgetAction = async (action, userId) => {

    const uid = new mongoose.Types.ObjectId(userId);

    switch (action.type) {

        // ==================================================
        // CREATE_BUDGET / UPDATE_BUDGET
        // ==================================================

        case "CREATE_BUDGET":
        case "UPDATE_BUDGET": {

            try {

                const budgetInput = action.budget || {};
                const amount      = Number(budgetInput.amount);
                const mode        = budgetInput.mode || "monthly";

                if (!amount || amount <= 0) {
                    return {
                        success: false,
                        action:  action.type,
                        message: "Please provide a valid budget amount (e.g., ₹15,000)."
                    };
                }

                const dateRange  = resolveDateRange(action.timePeriod || null);
                const budgetDate = new Date(dateRange.startDate);

                const existing = await Budget.findOne({
                    userId: uid,
                    $expr: {
                        $and: [
                            { $eq: [{ $year: "$date" },  budgetDate.getFullYear()] },
                            { $eq: [{ $month: "$date" }, budgetDate.getMonth() + 1] }
                        ]
                    }
                });

                let budget;
                let isUpdate = false;

                if (existing) {
                    const oldAmount  = existing.amount;
                    existing.amount  = amount;
                    existing.mode    = mode;
                    await existing.save();
                    budget   = existing;
                    isUpdate = true;

                    // Rich update message
                    const changeDir = amount > oldAmount ? "increased" : amount < oldAmount ? "decreased" : "kept the same";
                    const diff      = Math.abs(amount - oldAmount);

                    const message =
                        `## ✅ Budget Updated — ${dateRange.label}\n\n` +
                        `Your monthly budget has been **${changeDir}**.\n\n` +
                        `| | |\n` +
                        `|---|---|\n` +
                        `| Previous Budget | ₹${fmt(oldAmount)} |\n` +
                        `| New Budget | ₹${fmt(amount)} |\n` +
                        (diff > 0 ? `| Change | ${amount > oldAmount ? "+" : "-"}₹${fmt(diff)} |\n` : "") +
                        `\n` +
                        `Say "Show budget status" to see how your spending compares to this new budget.`;

                    return { success: true, action: action.type, message, budget };

                } else {
                    budget = await Budget.create({ amount, mode, date: budgetDate, userId: uid });

                    const message =
                        `## ✅ Budget Created — ${dateRange.label}\n\n` +
                        `Your monthly budget of **₹${fmt(amount)}** has been set.\n\n` +
                        `**📊 Quick Plan**\n` +
                        `- Daily allowance: **₹${fmt(amount / 30)}** per day\n` +
                        `- Weekly allowance: **₹${fmt(amount / 4)}** per week\n\n` +
                        `💡 Tip: A common split is 50% needs (₹${fmt(amount * 0.5)}), ` +
                        `30% wants (₹${fmt(amount * 0.3)}), 20% savings (₹${fmt(amount * 0.2)}).\n\n` +
                        `Say "Show budget status" anytime to track your progress.`;

                    return { success: true, action: action.type, message, budget };
                }

            } catch (error) {
                console.error("CREATE/UPDATE_BUDGET error:", error);
                return {
                    success: false,
                    action:  action.type,
                    message: "Could not save the budget. Please try again."
                };
            }
        }

        // ==================================================
        // DELETE_BUDGET
        // ==================================================

        case "DELETE_BUDGET": {

            try {

                const dateRange  = resolveDateRange(action.timePeriod || null);
                const budgetDate = new Date(dateRange.startDate);

                const deleted = await Budget.findOneAndDelete({
                    userId: uid,
                    $expr: {
                        $and: [
                            { $eq: [{ $year: "$date" },  budgetDate.getFullYear()] },
                            { $eq: [{ $month: "$date" }, budgetDate.getMonth() + 1] }
                        ]
                    }
                });

                if (!deleted) {
                    return {
                        success: false,
                        action:  "DELETE_BUDGET",
                        message: `No budget found for **${dateRange.label}** to delete.`
                    };
                }

                return {
                    success: true,
                    action:  "DELETE_BUDGET",
                    message: `🗑️ Budget of ₹${fmt(deleted.amount)} for **${dateRange.label}** has been deleted.`
                };

            } catch (error) {
                console.error("DELETE_BUDGET error:", error);
                return {
                    success: false,
                    action:  "DELETE_BUDGET",
                    message: "Could not delete the budget. Please try again."
                };
            }
        }

        // ==================================================
        // BUDGET_STATUS
        // ==================================================

        case "BUDGET_STATUS": {

            try {

                const dateRange  = resolveDateRange(action.timePeriod || null);
                const budgetDate = new Date(dateRange.startDate);

                // Find budget
                const budget = await Budget.findOne({
                    userId: uid,
                    $expr: {
                        $and: [
                            { $eq: [{ $year: "$date" },  budgetDate.getFullYear()] },
                            { $eq: [{ $month: "$date" }, budgetDate.getMonth() + 1] }
                        ]
                    }
                });

                if (!budget) {
                    return {
                        success: true,
                        action:  "BUDGET_STATUS",
                        message:
                            `## 💡 No Budget Set — ${dateRange.label}\n\n` +
                            `You haven't set a budget for ${dateRange.label} yet.\n\n` +
                            `Setting a budget helps you:\n` +
                            `- Track spending limits\n` +
                            `- Get overspending alerts\n` +
                            `- Plan daily allowances\n\n` +
                            `Try saying: _"Set a monthly budget of ₹20,000"_`
                    };
                }

                // Get total spending for the period
                const expenseResult = await Expense.aggregate([
                    {
                        $match: {
                            userId: uid,
                            date: {
                                $gte: new Date(dateRange.startDate),
                                $lte: new Date(dateRange.endDate)
                            }
                        }
                    },
                    { $group: { _id: null, total: { $sum: "$amount" } } }
                ]);

                // Get category breakdown for this period
                const catBreakdown = await Expense.aggregate([
                    {
                        $match: {
                            userId: uid,
                            date: {
                                $gte: new Date(dateRange.startDate),
                                $lte: new Date(dateRange.endDate)
                            }
                        }
                    },
                    { $group: { _id: "$category", total: { $sum: "$amount" } } },
                    { $sort: { total: -1 } },
                    { $limit: 4 }
                ]);

                const spent     = expenseResult[0]?.total || 0;
                const budgeted  = budget.amount;
                const remaining = budgeted - spent;
                const usedPct   = Number(((spent / budgeted) * 100).toFixed(1));

                // Days analysis
                const now      = new Date();
                const endOfMonth = new Date(dateRange.endDate);
                const startOfMonth = new Date(dateRange.startDate);

                const isCurrentMonth =
                    now.getFullYear() === budgetDate.getFullYear() &&
                    now.getMonth()    === budgetDate.getMonth();

                const daysElapsed = isCurrentMonth
                    ? Math.max(1, Math.ceil((now - startOfMonth) / (1000 * 60 * 60 * 24)))
                    : 30;

                const daysLeft = isCurrentMonth
                    ? Math.max(0, Math.ceil((endOfMonth - now) / (1000 * 60 * 60 * 24)))
                    : 0;

                const totalDays = Math.ceil((endOfMonth - startOfMonth) / (1000 * 60 * 60 * 24)) + 1;

                // Projected month-end spending
                const avgDailyActual  = spent > 0 ? spent / daysElapsed : 0;
                const projectedTotal  = isCurrentMonth && daysLeft > 0
                    ? spent + (avgDailyActual * daysLeft)
                    : spent;

                const safeDailyRemaining = isCurrentMonth && daysLeft > 0 && remaining > 0
                    ? remaining / daysLeft
                    : 0;

                // Status assessment
                let status, statusEmoji;
                if (remaining < 0) {
                    status = "❌ Budget Exceeded";
                    statusEmoji = "❌";
                } else if (usedPct >= 90) {
                    status = "🔴 Critical — Nearly Exhausted";
                    statusEmoji = "🔴";
                } else if (usedPct >= 75) {
                    status = "🟠 Warning — High Utilization";
                    statusEmoji = "🟠";
                } else if (usedPct >= 50) {
                    status = "🟡 Moderate — On Track";
                    statusEmoji = "🟡";
                } else {
                    status = "🟢 Healthy — Well Within Budget";
                    statusEmoji = "🟢";
                }

                // Category breakdown lines
                const catLines = catBreakdown.map(c => {
                    const catPct = safePct(c.total, budgeted);
                    return `| ${c._id} | ₹${fmt(c.total)} | ${catPct}% of budget |`;
                }).join("\n");

                // Recommendation based on data
                let recommendation = "";
                if (remaining < 0) {
                    const overshoot = Math.abs(remaining);
                    recommendation =
                        `You've exceeded your budget by ₹${fmt(overshoot)}. ` +
                        `Review your top spending categories and pause non-essential purchases.`;
                } else if (isCurrentMonth && daysLeft > 0 && projectedTotal > budgeted) {
                    const overrun = projectedTotal - budgeted;
                    recommendation =
                        `At your current pace (₹${fmt(avgDailyActual)}/day), you're projected to exceed ` +
                        `your budget by **₹${fmt(overrun)}**. ` +
                        `Reduce to **₹${fmt(safeDailyRemaining)}/day** for the remaining ${daysLeft} days to stay on track.`;
                } else if (isCurrentMonth && daysLeft > 0) {
                    recommendation =
                        `You're on track! You can safely spend **₹${fmt(safeDailyRemaining)}/day** ` +
                        `for the remaining ${daysLeft} days to stay within budget.`;
                } else {
                    recommendation = usedPct <= 80
                        ? `Good financial discipline! Budget utilization was within healthy limits.`
                        : `Budget utilization was high this period. Consider increasing your budget or reducing spending next month.`;
                }

                const message =
                    `## 💰 Budget Status — ${dateRange.label}\n\n` +
                    `| | |\n` +
                    `|---|---|\n` +
                    `| Monthly Budget | ₹${fmt(budgeted)} |\n` +
                    `| Amount Spent | ₹${fmt(spent)} |\n` +
                    `| Remaining | ₹${fmt(Math.max(remaining, 0))} |\n` +
                    `| **Utilization** | **${usedPct}%** |\n` +
                    `| Status | ${status} |\n\n` +
                    `---\n\n` +
                    `## 📊 Spending Analysis\n\n` +
                    `- **Average daily spending:** ₹${fmt(avgDailyActual)}\n` +
                    (isCurrentMonth && daysLeft > 0 ? `- **Days remaining:** ${daysLeft} of ${totalDays}\n` : "") +
                    (isCurrentMonth && daysLeft > 0 ? `- **Projected month-end:** ₹${fmt(projectedTotal)} ${projectedTotal > budgeted ? "⚠️ Over budget" : "✅ Within budget"}\n` : "") +
                    (safeDailyRemaining > 0 ? `- **Safe daily budget:** ₹${fmt(safeDailyRemaining)} for remaining days\n` : "") +
                    `\n` +
                    (catLines
                        ? `## 🏷️ Top Spending Categories\n\n| Category | Spent | % of Budget |\n|----------|-------|-------------|\n${catLines}\n\n`
                        : "") +
                    `---\n\n` +
                    `**📌 Recommendation**\n\n${recommendation}`;

                return {
                    success: true,
                    action:  "BUDGET_STATUS",
                    message,
                    data: {
                        budgeted,
                        spent,
                        remaining,
                        usedPercentage: usedPct,
                        projectedTotal: Math.round(projectedTotal),
                        safeDailyRemaining: Math.round(safeDailyRemaining),
                        avgDailyActual: Math.round(avgDailyActual),
                        daysLeft: isCurrentMonth ? daysLeft : null,
                        isExceeded: remaining < 0
                    }
                };

            } catch (error) {
                console.error("BUDGET_STATUS error:", error);
                return {
                    success: false,
                    action:  "BUDGET_STATUS",
                    message: "Could not fetch budget status. Please try again."
                };
            }
        }

        default:
            return {
                success: false,
                action:  action.type,
                message: `Unsupported budget action: ${action.type}`
            };
    }
};