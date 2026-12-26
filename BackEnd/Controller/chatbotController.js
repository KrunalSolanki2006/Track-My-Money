import mongoose from "mongoose";

import { parseChatbotQuestion } from "../Services/chatbotParser.js";

import {
  getMonthlyFinancialData,
  getFinancialComparison,
  getTopExpenseCategories,
} from "../Services/chatbotFinance.js";

import { generateFinancialResponse } from "../Services/chatbotAI.js";

const OUTSIDE_RESPONSE =
  "Sorry, but I'm specifically designed to assist with your personal finances through SmartSpend AI. I can help you track expenses, analyze spending habits, manage budgets, compare monthly expenses, and discover ways to save money. I'm unable to assist with requests outside these areas.";

export const chatWithAI = async (req, res) => {
  try {
    // -----------------------------------------
    // 1. AUTHENTICATION
    // -----------------------------------------

    const userId = req.user?._id;

    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // -----------------------------------------
    // 2. VALIDATE USER MESSAGE
    // -----------------------------------------

    const { message } = req.body;

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 500
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid message (maximum 500 characters).",
      });
    }

    const userMessage = message.trim();

    // -----------------------------------------
    // 3. PARSE USER QUESTION
    // -----------------------------------------

    const parsed = await parseChatbotQuestion(userMessage);

    // -----------------------------------------
    // 4. HANDLE BASIC CONVERSATION
    // -----------------------------------------

    if (parsed.type === "basic") {
      return res.status(200).json({
        success: true,
        response: parsed.response,
        intent: "basic",
      });
    }

    // -----------------------------------------
    // 5. HANDLE OUTSIDE-SCOPE QUESTIONS
    // -----------------------------------------

    if (parsed.type === "outside") {
      return res.status(200).json({
        success: true,
        response: OUTSIDE_RESPONSE,
        intent: "outside",
      });
    }

    // -----------------------------------------
    // 6. RETRIEVE FINANCIAL DATA
    // -----------------------------------------

    let financialData;

    const isComparison = parsed.intent === "comparison";

    // TOP SPENDING CATEGORIES
    if (parsed.intent === "top_categories") {
      const period = parsed.periods?.[0];

      if (!period) {
        throw new Error("A valid period is required for top categories.");
      }

      financialData = await getTopExpenseCategories(
        userId,
        period.month,
        period.year,
        parsed.limit || 3,
      );
    }

    // MONTHLY COMPARISON
    else if (isComparison) {
      financialData = await getFinancialComparison(
        userId,
        parsed.periods,
        parsed.category,
      );
    }

    // NORMAL FINANCIAL ANALYSIS
    else {
      const period = parsed.periods?.[0];

      if (!period) {
        throw new Error("A valid financial period is required.");
      }

      financialData = await getMonthlyFinancialData(
        userId,
        period.month,
        period.year,
        parsed.category,
      );
    }

    // -----------------------------------------
    // 7. HANDLE TOP CATEGORY RESPONSE
    // -----------------------------------------

    // Do not send this request to Ollama.
    // MongoDB has already calculated the exact ranking.

    if (parsed.intent === "top_categories") {
      const categories = financialData.topCategories || [];

      if (!categories.length) {
        return res.status(200).json({
          success: true,
          response: `No expense transactions were found for ${financialData.period}.`,
          intent: "top_categories",
          financialData,
        });
      }

      const categoryList = categories
        .map(
          (item, index) =>
            `${index + 1}. ${item.category} - ₹${Number(item.totalSpent).toLocaleString("en-IN")} (${item.transactionCount} transactions)`,
        )
        .join("\n");

      return res.status(200).json({
        success: true,
        response: `Your top ${categories.length} spending categories for ${financialData.period} are:\n\n${categoryList}`,
        intent: "top_categories",
        financialData,
      });
    }

    // -----------------------------------------
    // 8. DETERMINE AI RESPONSE INSTRUCTIONS
    // -----------------------------------------

    const recommendationIntent = Boolean(parsed.wantsAdvice);

    // -----------------------------------------
    // 9. GENERATE AI RESPONSE
    // -----------------------------------------

    const answer = await generateFinancialResponse({
      question: userMessage,

      financialData,

      selectedCategory: parsed.category,

      wantsAdvice: recommendationIntent,

      intent: isComparison ? "comparison" : parsed.intent,
    });

    // -----------------------------------------
    // 10. SEND RESPONSE
    // -----------------------------------------

    return res.status(200).json({
      success: true,

      response: answer,

      intent: parsed.intent,

      selectedCategory: parsed.category,

      periods: parsed.periods,

      financialData,
    });
  } catch (error) {
    console.error("Chatbot Error:", error);

    return res.status(500).json({
      success: false,

      message: "Unable to process your request.",
    });
  }
};
