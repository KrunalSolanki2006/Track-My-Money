import Groq from "groq-sdk";
import { getMonthlySummary, getCategoryBreakdown } from "./insightService.js";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

// ==========================================================
// Chatbot Financial Recommendation
// @param {string} userId
// @param {Object|null} dateRange — { startDate, endDate, label }
// ==========================================================

export const generateAIRecommendation = async (userId, dateRange = null) => {

    try {

        // -------------------------------------------------------
        // Fetch real expense context data for the period
        // -------------------------------------------------------

        const summary = await getMonthlySummary(userId, dateRange);

        const categoryBreakdown = await getCategoryBreakdown(userId, dateRange);

        // -------------------------------------------------------
        // Build period label
        // -------------------------------------------------------

        const periodLabel = dateRange?.label
            || new Date().toLocaleString("en-IN", { month: "long", year: "numeric" });

        // -------------------------------------------------------
        // Handle no data case
        // -------------------------------------------------------

        if (summary.totalSpending === 0) {

            return (
                `I don't have any expense data for **${periodLabel}** yet. ` +
                `Please add some expenses first, and I'll provide personalized recommendations!`
            );

        }

        // -------------------------------------------------------
        // Build rich context prompt
        // -------------------------------------------------------

        const categoryLines = categoryBreakdown
            .map(c => `  • ${c._id}: ₹${c.total.toFixed(2)}`)
            .join("\n");

        const paymentLines = Object.entries(summary.paymentBreakdown || {})
            .map(([method, pct]) => `  • ${method}: ${pct}%`)
            .join("\n");

        const prompt = `
Period: ${periodLabel}

SPENDING SUMMARY:
  Total Spending: ₹${summary.totalSpending.toFixed(2)}
  Total Transactions: ${summary.totalTransactions}
  Average Daily Spending: ₹${summary.averageDailySpending.toFixed(2)}

HIGHEST EXPENSE:
  Amount: ₹${summary.highestExpense?.amount ?? 0}
  Category: ${summary.highestExpense?.category ?? "-"}
  Description: ${summary.highestExpense?.subCategory ?? "-"}

CATEGORY BREAKDOWN:
${categoryLines || "  No category data."}

PAYMENT METHODS:
${paymentLines || "  No payment data."}

Based on this real spending data, provide 4-6 practical, specific, and personalized
financial recommendations. Be concise, actionable, and encouraging.
Reference specific numbers from the data where relevant.
`;

        // -------------------------------------------------------
        // Call LLM with context
        // -------------------------------------------------------

        const response = await groq.chat.completions.create({

            model: "llama-3.3-70b-versatile",

            temperature: 0.4,

            messages: [
                {
                    role: "system",
                    content:
                        "You are an experienced financial advisor. " +
                        "Provide practical, concise and personalized financial guidance " +
                        "based on the user's actual spending data. " +
                        "Use bullet points. Be specific — reference actual numbers."
                },
                {
                    role: "user",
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
// Monthly Report AI Analysis
// (unchanged — used by reportExecutor)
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

            model: "llama-3.3-70b-versatile",

            temperature: 0.2,

            response_format: {
                type: "json_object"
            },

            messages: [

                {
                    role: "system",
                    content:
                        "You are a professional financial advisor. Always return valid JSON."
                },

                {
                    role: "user",
                    content: prompt
                }

            ]

        });

        return JSON.parse(
            response.choices[0].message.content
        );

    } catch (error) {

        console.error("Monthly Report AI Error:", error);

        return {

            aiSummary:
                "AI analysis could not be generated.",

            overallReview:
                "Financial review is unavailable.",

            strengths: [],

            concerns: [],

            recommendations: [],

            goals: []

        };

    }

};