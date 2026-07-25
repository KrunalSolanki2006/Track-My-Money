import {
    compareMonths,
    getDailyTrend
} from "./insightService.js";

export const executeInsightAction = async (action, userId) => {

    switch (action.type) {

        case "COMPARE_MONTHS":

            return {
                success: true,
                action: "COMPARE_MONTHS",
                data: await compareMonths(userId)
            };

        case "DAILY_SPENDING_TREND":

            return {
                success: true,
                action: "DAILY_SPENDING_TREND",
                data: await getDailyTrend(userId)
            };

        default:

            return {
                success: false,
                message: "Unsupported insight action."
            };
    }

};