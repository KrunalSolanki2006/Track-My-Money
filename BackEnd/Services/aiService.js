import groq from "../config/groq.js";
import assistantPrompt from "../Utils/assistantPrompt.js";

import { executeActions } from "./actionsExecutor.js";
import { validateExpenses } from "../Utils/validateExpenses.js";

import { mergePendingConversation } from "./mergePendingConversation.js";

import { generateGeneralResponse } from "./generalChatService.js";

import {
  savePendingConversation,
  getPendingConversation,
} from "./conversationState.js";

export const processMessage = async (message, userId) => {
  try {


    // ==========================
    // Pending Conversation
    // ==========================

    const pendingConversation = getPendingConversation(userId);

if (pendingConversation) {

    return await mergePendingConversation(
        userId,
        message
    );

}

    // ==========================
    // Ask Groq
    // ==========================

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      temperature: 0.2,

      response_format: {
        type: "json_object",
      },

      messages: [
        {
          role: "system",
          content: assistantPrompt,
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    const aiResponse = completion.choices[0].message.content;

    const parsedResponse = JSON.parse(aiResponse);

    const generalAction = parsedResponse.actions?.find(
    action => action.type === "GENERAL_CHAT"
);

if (generalAction) {

    const reply = await generateGeneralResponse(message);

    return {
        success: true,
        action: "GENERAL_CHAT",
        message: reply,
    };

}

    

    // ==========================
    // Validate ADD_EXPENSE
    // ==========================

    const addExpenseAction = parsedResponse.actions?.find(
      action => action.type === "ADD_EXPENSE"
    );

    if (addExpenseAction) {

      const validation = validateExpenses(
        addExpenseAction.expenses
      );

      if (!validation.isComplete) {

        savePendingConversation(userId, {
          actions: parsedResponse.actions,
          questions: validation.questions,
          originalMessage: message,
          updatedAt: Date.now(),
        });

        return {
          success: true,
          action: "FOLLOWUP_REQUIRED",
          question: validation.questions[0],
        };
      }
    }

    // ==========================
    // Execute Actions
    // ==========================

    const results = await executeActions(
      parsedResponse.actions,
      userId
    );

    // ==========================
    // Friendly Success Message
    // ==========================

    let assistantMessage = "Done.";

    const addExpenseResult = results.find(
      r => r.action === "ADD_EXPENSE" && r.success
    );

    if (addExpenseResult) {

      assistantMessage =
        addExpenseResult.total === 1
          ? "✅ Your expense has been added successfully."
          : `✅ ${addExpenseResult.total} expenses have been added successfully.`;

    }

    return {
      success: true,
      action: "EXECUTED",
      message: assistantMessage,
      data: results,
    };

  } catch (error) {

    console.error("Groq Error:", error);

    throw new Error("Failed to process AI request.");
  }
};