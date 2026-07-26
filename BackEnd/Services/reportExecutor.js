import { generateMonthlyReport } from "./reportService.js";
import { generateMonthlyReportAnalysis } from "./recommendationService.js";
import { generateReportPDF } from "./reportGenerator.js";
import { resolveDateRange } from "../Utils/dateRangeResolver.js";

export const executeReportAction = async (action, userId) => {

    switch (action.type) {

        case "MONTHLY_REPORT": {

            try {

                // ======================================
                // Resolve Time Period
                // ======================================

                const dateRange = resolveDateRange(action.timePeriod || null);

                // ======================================
                // Detect yearly report request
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

                const reportData = await generateMonthlyReport(
                    userId,
                    dateRange
                );

                // ======================================
                // Generate AI Analysis
                // ======================================

                const aiAnalysis =
                    await generateMonthlyReportAnalysis(reportData);

                // ======================================
                // Merge Report + AI
                // ======================================

                const finalReport = {
                    ...reportData,
                    ...aiAnalysis
                };

                // ======================================
                // Generate PDF
                // ======================================

                const pdf = await generateReportPDF(finalReport);

                return {

                    success: true,

                    action: "MONTHLY_REPORT",

                    message: `📄 Report for **${dateRange.label}** generated successfully.`,

                    report: finalReport,

                    pdf

                };

            } catch (error) {

                console.error("Report Generation Error:", error);

                return {

                    success: false,

                    action: "MONTHLY_REPORT",

                    message: "Failed to generate report. Please try again."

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