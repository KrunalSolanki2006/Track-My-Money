import Groq from "groq-sdk";

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

// ==========================================================
// Chatbot Financial Recommendation
// ==========================================================

export const generateAIRecommendation = async (prompt) => {

    try {

        const response = await groq.chat.completions.create({

            model: "llama-3.3-70b-versatile",

            temperature: 0.4,

            messages: [
                {
                    role: "system",
                    content:
                        "You are an experienced financial advisor. Provide practical, concise and personalized financial guidance."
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

Amount: ₹${report.highestExpense.amount}

Category: ${report.highestExpense.category}

SubCategory: ${report.highestExpense.subCategory}

==================================================
LOWEST EXPENSE
==================================================

Amount: ₹${report.lowestExpense.amount}

Category: ${report.lowestExpense.category}

SubCategory: ${report.lowestExpense.subCategory}

==================================================
CATEGORY BREAKDOWN
==================================================

Highest Category:
${report.highestCategory.category}
₹${report.highestCategory.amount}

Lowest Category:
${report.lowestCategory.category}
₹${report.lowestCategory.amount}

${report.categoryBreakdown
.map(item => `
${item.name}

Amount : ₹${item.amount}

Percentage : ${item.percentage}%
`)
.join("\n")}

==================================================
PAYMENT METHODS
==================================================

${report.paymentMethods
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

${report.mostExpensiveDay.date}

₹${report.mostExpensiveDay.amount}

==================================================
LEAST EXPENSIVE DAY
==================================================

${report.leastExpensiveDay.date}

₹${report.leastExpensiveDay.amount}

==================================================
DAILY TREND
==================================================

${report.dailyTrend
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