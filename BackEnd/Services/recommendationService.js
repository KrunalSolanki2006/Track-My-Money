import Groq from "groq-sdk";
import mongoose from "mongoose";
import {
    getMonthlySummary,
    getCategoryBreakdown,
    compareMonths
} from "./insightService.js";
import Budget from "../Models/Budget.js";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// ==========================================================
// Safe helpers
// ==========================================================

const fmt     = (n) => Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 });
const safePct = (part, total) => total > 0 ? ((part / total) * 100).toFixed(1) : "0.0";

// ==========================================================
// Chatbot Financial Recommendation (FINANCIAL_GUIDANCE)
// @param {string} userId
// @param {Object|null} dateRange — { startDate, endDate, label }
// ==========================================================

export const generateAIRecommendation = async (userId, dateRange = null) => {

    try {

        const uid = new mongoose.Types.ObjectId(userId);

        // -------------------------------------------------------
        // Fetch spending data
        // -------------------------------------------------------

        const summary          = await getMonthlySummary(userId, dateRange);
        const categoryBreakdown = await getCategoryBreakdown(userId, dateRange);

        const periodLabel = dateRange?.label
            || new Date().toLocaleString("en-IN", { month: "long", year: "numeric" });

        // -------------------------------------------------------
        // Handle no data
        // -------------------------------------------------------

        if (summary.totalSpending === 0) {
            return (
                `I don't have any expense data for **${periodLabel}** yet.\n\n` +
                `Start adding expenses and I'll provide personalized recommendations based on your actual spending!`
            );
        }

        // -------------------------------------------------------
        // Fetch budget context
        // -------------------------------------------------------

        let budgetAmount   = null;
        let budgetPct      = null;
        let budgetLine     = "Not set";
        let remainingLine  = "";

        try {
            const budgetDate = dateRange ? new Date(dateRange.startDate) : new Date();
            const budget = await Budget.findOne({
                userId: uid,
                $expr: {
                    $and: [
                        { $eq: [{ $year: "$date" }, budgetDate.getFullYear()] },
                        { $eq: [{ $month: "$date" }, budgetDate.getMonth() + 1] }
                    ]
                }
            });

            if (budget) {
                budgetAmount  = budget.amount;
                budgetPct     = safePct(summary.totalSpending, budgetAmount);
                const remaining = budgetAmount - summary.totalSpending;
                budgetLine    = `₹${fmt(budgetAmount)} (${budgetPct}% used)`;
                remainingLine = `Remaining Budget: ₹${fmt(Math.max(remaining, 0))} ${remaining < 0 ? "(EXCEEDED)" : ""}`;
            }
        } catch {}

        // -------------------------------------------------------
        // Fetch month-over-month comparison
        // -------------------------------------------------------

        let comparisonLine = "";
        let prevMonthTotal = 0;

        try {
            const comp = await compareMonths(userId, dateRange);
            prevMonthTotal = comp.previousMonth || 0;
            if (prevMonthTotal > 0) {
                const diff    = comp.difference;
                const sign    = diff >= 0 ? "+" : "";
                const pct     = Math.abs(comp.percentage || 0).toFixed(1);
                const dir     = diff >= 0 ? "increased" : "decreased";
                comparisonLine = `vs Last Month: ${sign}₹${fmt(Math.abs(diff))} (${sign}${pct}% — ${dir})`;
            }
        } catch {}

        // -------------------------------------------------------
        // Build category context
        // -------------------------------------------------------

        const topCategories = categoryBreakdown
            .sort((a, b) => b.total - a.total)
            .slice(0, 6);

        const categoryLines = topCategories.map(c => {
            const pct = safePct(c.total, summary.totalSpending);
            return `  • ${c._id}: ₹${fmt(c.total)} (${pct}% of total)`;
        }).join("\n");

        const paymentLines = Object.entries(summary.paymentBreakdown || {})
            .map(([method, pct]) => `  • ${method}: ${pct}%`)
            .join("\n");

        const highestCatName  = topCategories[0]?._id  || "—";
        const highestCatAmt   = topCategories[0]?.total || 0;
        const highestCatPct   = safePct(highestCatAmt, summary.totalSpending);

        // -------------------------------------------------------
        // Rich recommendation prompt
        // -------------------------------------------------------

        const prompt = `
You are TrackBot — a professional personal finance advisor.

Generate EXACTLY 5 personalized, data-driven financial recommendations for the user.

STRICT RULES:
- Every recommendation MUST reference specific numbers from the user's actual data below.
- NEVER write generic advice like "Save more money" or "Reduce unnecessary spending".
- Each recommendation must cite a specific category, amount, or percentage from the data.
- Be direct, warm, and actionable. Use a financial advisor tone.
- Use markdown: ### for each recommendation number, **bold** for key numbers.
- Each recommendation must have: what the data shows → why it matters → specific action with ₹ target.

===== USER'S ACTUAL FINANCIAL DATA =====

Period: ${periodLabel}
Total Spending: ₹${fmt(summary.totalSpending)}
Total Transactions: ${summary.totalTransactions}
Average Daily Spending: ₹${fmt(summary.averageDailySpending)}
Highest Single Expense: ₹${fmt(summary.highestExpense?.amount)} on ${summary.highestExpense?.subCategory || summary.highestExpense?.category || "—"}
${comparisonLine ? `Month-over-Month: ${comparisonLine}` : ""}
${prevMonthTotal > 0 ? `Previous Month Total: ₹${fmt(prevMonthTotal)}` : ""}

Budget: ${budgetLine}
${remainingLine}

TOP SPENDING CATEGORIES:
${categoryLines || "  No category data."}

Highest Category: ${highestCatName} — ₹${fmt(highestCatAmt)} (${highestCatPct}% of total spending)

PAYMENT METHODS:
${paymentLines || "  No payment data."}

===== RECOMMENDATION REQUIREMENTS =====

Cover these areas (in order of priority based on the data):
1. Address the highest spending category — if it's >35% of total, recommend a specific ₹ reduction target.
2. Comment on month-over-month trend — if spending increased, explain the impact and suggest action.
3. Address budget utilization — if >75% used, warn about projected overspending with a safe daily ₹ target.
4. Suggest one savings opportunity based on a specific category that could be reduced.
5. Give one positive habit reinforcement if any category decreased, OR suggest a savings goal based on their spending level.

FORMAT YOUR RESPONSE EXACTLY LIKE THIS:

### 1. [Specific Title Based on Data]
**Insight:** [what the data shows with specific ₹ numbers and percentages]
**Action:** [specific step with ₹ target or % reduction goal]

### 2. [Title]
...continue for all 5
`;

        // -------------------------------------------------------
        // Call LLM
        // -------------------------------------------------------

        const response = await groq.chat.completions.create({
            model:       "llama-3.3-70b-versatile",
            temperature: 0.35,
            messages: [
                {
                    role:    "system",
                    content: "You are TrackBot — a professional personal finance advisor. Always generate specific, data-driven recommendations using the exact numbers provided. Never give generic advice. Format responses in clean markdown."
                },
                {
                    role:    "user",
                    content: prompt
                }
            ]
        });

        return response.choices[0].message.content;

    } catch (error) {
        console.error("Groq Recommendation Error:", error);
        throw new Error("Failed to generate AI recommendation.");
    }

};

// ==========================================================
// Monthly Report AI Analysis (used by reportExecutor — unchanged)
// ==========================================================

export const generateMonthlyReportAnalysis = async (report) => {

    try {

        const prompt = `
You are a Certified Financial Advisor.

Your task is to analyze a user's monthly financial report and generate professional insights for a PDF report.

Return ONLY valid JSON.

Schema:

{
  "aiSummary":"",
  "overallReview":"",
  "strengths":[],
  "concerns":[],
  "recommendations":[],
  "goals":[]
}

Rules:

- Return valid JSON only.
- Do not use markdown.
- Do not use \`\`\`json.
- Do not explain anything.
- Give exactly:
  - 3 strengths
  - 3 concerns
  - 4 recommendations
  - 3 goals
- Keep every point under 20 words.

==================================================
USER
==================================================

Name: ${report.userName}

Month: ${report.month}

==================================================
SUMMARY
==================================================

Total Spending: ₹${report.totalSpending}

Transactions: ${report.totalTransactions}

Average Daily Spending: ₹${report.averageDaily}

Health Score: ${report.healthScore}/100

==================================================
HIGHEST EXPENSE
==================================================

Amount: ₹${report.highestExpense?.amount ?? 0}

Category: ${report.highestExpense?.category ?? "-"}

SubCategory: ${report.highestExpense?.subCategory ?? "-"}

==================================================
LOWEST EXPENSE
==================================================

Amount: ₹${report.lowestExpense?.amount ?? 0}

Category: ${report.lowestExpense?.category ?? "-"}

SubCategory: ${report.lowestExpense?.subCategory ?? "-"}

==================================================
CATEGORY BREAKDOWN
==================================================

Highest Category:
${report.highestCategory?.category ?? "-"}
₹${report.highestCategory?.amount ?? 0}

Lowest Category:
${report.lowestCategory?.category ?? "-"}
₹${report.lowestCategory?.amount ?? 0}

${(report.categoryBreakdown || [])
.map(item => `
${item.name || item.category}

Amount : ₹${item.amount}

Percentage : ${item.percentage}%
`)
.join("\n")}

==================================================
PAYMENT METHODS
==================================================

${(report.paymentMethods || [])
.map(item => `${item.name} : ${item.percentage}%`)
.join("\n")}

==================================================
MONTH COMPARISON
==================================================

Current Month : ₹${report.currentMonthSpending}

Previous Month : ₹${report.previousMonthSpending}

Percentage Change : ${report.percentageChange}%

==================================================
MOST EXPENSIVE DAY
==================================================

${report.mostExpensiveDay?.date ?? "-"}

₹${report.mostExpensiveDay?.amount ?? 0}

==================================================
LEAST EXPENSIVE DAY
==================================================

${report.leastExpensiveDay?.date ?? "-"}

₹${report.leastExpensiveDay?.amount ?? 0}

==================================================
DAILY TREND
==================================================

${(report.dailyTrend || [])
.map(day => `${day.date} : ₹${day.amount}`)
.join("\n")}
`;

        const response = await groq.chat.completions.create({
            model:           "llama-3.3-70b-versatile",
            temperature:     0.2,
            response_format: { type: "json_object" },
            messages: [
                {
                    role:    "system",
                    content: "You are a professional financial advisor. Always return valid JSON."
                },
                {
                    role:    "user",
                    content: prompt
                }
            ]
        });

        return JSON.parse(response.choices[0].message.content);

    } catch (error) {

        console.error("Monthly Report AI Error:", error);

        return {
            aiSummary:       "AI analysis could not be generated.",
            overallReview:   "Financial review is unavailable.",
            strengths:       [],
            concerns:        [],
            recommendations: [],
            goals:           []
        };
    }

};