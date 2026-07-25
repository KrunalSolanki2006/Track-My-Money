import { generateAIRecommendation } from "./recommendationService.js";

export const executeRecommendationAction = async (action, userId) => {

    switch (action.type) {

        case "FINANCIAL_GUIDANCE":

            const recommendation = await generateAIRecommendation(userId);

            return {

                success: true,

                action: "FINANCIAL_GUIDANCE",

                message: "Financial recommendations generated successfully.",

                recommendation

            };

        default:

            return {

                success: false,

                action: action.type,

                message: "Unsupported Recommendation Action"

            };

    }

};