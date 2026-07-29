import { generateMonthlyReport } from "./reportService.js";
import { generateMonthlyReportAnalysis } from "./recommendationService.js";
import { generateReportPDF } from "./reportGenerator.js";
import { resolveDateRange } from "../Utils/dateRangeResolver.js";

// ============================================================
// Helpers
// ============================================================

const fmt = (n) => Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 });

const healthLabel = (score) => {
    if (score >= 85) return "🟢 Excellent";
    if (score >= 70) return "🟡 Good";
    if (score >= 50) return "🟠 Fair";
    return "🔴 Needs Attention";
};

export const executeReportAction = async (action, userId) => {

    switch (action.type) {

        case "MONTHLY_REPORT": {

            try {

                // ======================================
                // Resolve Time Period
                // ======================================

                const dateRange = resolveDateRange(action.timePeriod || null);

                // ======================================
                // Block yearly reports
                // ======================================

                if (
                    action.timePeriod?.type === "specific_year" ||
                    action.timePeriod?.type === "current_year"
                ) {
                    return {
                        success: false,
                        action: "MONTHLY_REPORT",
                        message:
                            `📊 Yearly reports are not yet supported. ` +
                            `Please specify a month — for example, ` +
                            `"Generate report for January ${action.timePeriod.year || new Date().getFullYear()}".`,
                    };
                }

                // ======================================
                // Generate Report Data
                // ======================================

                const reportData = await generateMonthlyReport(userId, dateRange);

                // ======================================
                // Generate AI Analysis
                // ======================================

                const aiAnalysis = await generateMonthlyReportAnalysis(reportData);

                // ======================================
                // Merge Report + AI
                // ======================================

                const finalReport = { ...reportData, ...aiAnalysis };

                // ======================================
                // Generate PDF
                // ======================================

                const pdf = await generateReportPDF(finalReport);

                // ======================================
                // Build Rich Confirmation Message
                // ======================================

                const totalSpending   = finalReport.totalSpending || 0;
                const totalTx         = finalReport.totalTransactions || 0;
                const avgDaily        = finalReport.averageDaily || 0;
                const healthScore     = finalReport.healthScore ?? 0;
                const highestCat      = finalReport.highestCategory;
                const highestExpense  = finalReport.highestExpense;
                const mostExpDay      = finalReport.mostExpensiveDay;
                const currMonth       = finalReport.currentMonthSpending || 0;
                const prevMonth       = finalReport.previousMonthSpending || 0;
                const pctChange       = finalReport.percentageChange;

                // Month-over-month change line
                let momLine = "";
                if (prevMonth > 0) {
                    const diff    = currMonth - prevMonth;
                    const arrow   = diff >= 0 ? "▲" : "▼";
                    const sign    = diff >= 0 ? "+" : "";
                    const absDiff = Math.abs(diff);
                    const absPct  = Math.abs(pctChange || 0).toFixed(1);
                    momLine = `| vs Last Month | ${arrow} ${sign}₹${fmt(absDiff)} (${sign}${absPct}%) |`;
                }

                // AI summary (first sentence of aiSummary if available)
                const aiSummary = finalReport.aiSummary
                    ? finalReport.aiSummary.split(".")[0].trim() + "."
                    : "";

                const message =
                    `## 📄 ${dateRange.label} Report — Ready!\n\n` +
                    `Your complete financial report has been generated successfully.\n\n` +
                    `---\n\n` +
                    `## 📊 Report Highlights\n\n` +
                    `| Metric | Value |\n` +
                    `|--------|-------|\n` +
                    `| Total Spending | ₹${fmt(totalSpending)} |\n` +
                    `| Total Transactions | ${totalTx} |\n` +
                    `| Average Daily Spending | ₹${fmt(avgDaily)} |\n` +
                    (highestCat ? `| Highest Category | ${highestCat.category} — ₹${fmt(highestCat.amount)} |\n` : "") +
                    (highestExpense ? `| Largest Single Expense | ${highestExpense.subCategory || highestExpense.category} — ₹${fmt(highestExpense.amount)} |\n` : "") +
                    (mostExpDay ? `| Highest Spending Day | ${mostExpDay.date} — ₹${fmt(mostExpDay.amount)} |\n` : "") +
                    `| Financial Health Score | ${healthScore}/100 — ${healthLabel(healthScore)} |\n` +
                    (momLine ? momLine + "\n" : "") +
                    `\n---\n\n` +
                    (aiSummary ? `**💡 AI Summary:** ${aiSummary}\n\n` : "") +
                    `Your detailed PDF report is ready for download below. ⬇️`;

                return {
                    success: true,
                    action: "MONTHLY_REPORT",
                    message,
                    report: finalReport,
                    payload: {
                        reportUrl: `http://localhost:3000${pdf.downloadUrl}`,
                        fileName: pdf.fileName
                    }
                };

            } catch (error) {

                console.error("Report Generation Error:", error);

                return {
                    success: false,
                    action: "MONTHLY_REPORT",
                    message: "⚠️ Failed to generate report. Please try again."
                };

            }
        }

        default:

            return {
                success: false,
                action: action.type,
                message: `Unsupported Report Action: ${action.type}`
            };

    }

};