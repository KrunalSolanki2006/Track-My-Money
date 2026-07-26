import { generateAIRecommendation } from "./recommendationService.js";
import { resolveDateRange } from "../Utils/dateRangeResolver.js";

export const executeRecommendationAction = async (action, userId) => {

    switch (action.type) {

        case "FINANCIAL_GUIDANCE": {

            // ======================================
            // Resolve Time Period
            // ======================================

            const dateRange = resolveDateRange(action.timePeriod || null);

            // ======================================
            // Generate Recommendation
            // ======================================

            const recommendation = await generateAIRecommendation(
                userId,
                dateRange
            );

            return {

                success: true,

                action: "FINANCIAL_GUIDANCE",

                message: `💡 Financial recommendations for **${dateRange.label}**:`,

                recommendation

            };

        }

        default:

            return {

                success: false,

                action: action.type,

                message: "Unsupported Recommendation Action"

            };

    }

};