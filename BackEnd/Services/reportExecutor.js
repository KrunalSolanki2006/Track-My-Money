import { generateMonthlyReport } from "./reportService.js";
import { generateMonthlyReportAnalysis } from "./recommendationService.js";
import { generateReportPDF } from "./reportGenerator.js";

export const executeReportAction = async (action, userId) => {

    switch (action.type) {

        case "MONTHLY_REPORT": {

            try {

                // ======================================
                // Generate Report Data
                // ======================================

                const reportData = await generateMonthlyReport(userId);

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

                    message: "Monthly report generated successfully.",

                    report: finalReport,

                    pdf

                };

            } catch (error) {

                console.error("Report Generation Error:", error);

                return {

                    success: false,

                    action: "MONTHLY_REPORT",

                    message: "Failed to generate monthly report."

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