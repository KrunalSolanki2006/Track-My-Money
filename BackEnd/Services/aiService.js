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

// ============================================================
// processMessage — main AI orchestrator
// ============================================================

export const processMessage = async (message, userId) => {
  try {

    // =====================================================
    // Step 1: Pending Conversation (follow-up flow)
    // =====================================================

    const pendingConversation = getPendingConversation(userId);

    if (pendingConversation) {
      return await mergePendingConversation(userId, message);
    }

    // =====================================================
    // Step 2: Ask LLM to parse intent
    // =====================================================

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      temperature: 0.2,

      response_format: {
        type: "json_object",
      },

      messages: [
        {
          role: "system",
          content: assistantPrompt(),   // function — injects current year/date
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    const aiResponse = completion.choices[0].message.content;

    let parsedResponse;

    try {
      parsedResponse = JSON.parse(aiResponse);
    } catch {
      // If JSON parse fails, treat as general chat
      const reply = await generateGeneralResponse(message);
      return {
        success: true,
        action: "GENERAL_CHAT",
        message: reply,
      };
    }

    const actions = parsedResponse.actions;

    if (!Array.isArray(actions) || actions.length === 0) {
      const reply = await generateGeneralResponse(message);
      return {
        success: true,
        action: "GENERAL_CHAT",
        message: reply,
      };
    }

    // =====================================================
    // Step 3: Check for GENERAL_CHAT intent
    // =====================================================

    const isOnlyGeneralChat =
      actions.length === 1 && actions[0].type === "GENERAL_CHAT";

    const hasGeneralChat = actions.some(a => a.type === "GENERAL_CHAT");

    if (isOnlyGeneralChat) {
      const reply = await generateGeneralResponse(message);
      return {
        success: true,
        action: "GENERAL_CHAT",
        message: reply,
      };
    }

    // =====================================================
    // Step 4: Safety Gate — ADD_EXPENSE intent check
    // =====================================================

    const addExpenseAction = actions.find(
      (a) => a.type === "ADD_EXPENSE"
    );

    if (addExpenseAction) {

      // -------------------------------------------------------
      // If addIntentConfirmed is NOT true, do NOT save to DB.
      // Reply conversationally instead.
      // -------------------------------------------------------

      if (!addExpenseAction.addIntentConfirmed) {

        const expenses = addExpenseAction.expenses || [];

        let reply;

        if (expenses.length > 0 && expenses[0].amount) {
          const exp = expenses[0];
          const amount = exp.amount ? `₹${exp.amount}` : "";
          const desc = exp.description || exp.category || "that";
          reply =
            `I see you spent ${amount} on ${desc}. ` +
            `If you'd like me to **save this expense**, just say ` +
            `"Add ${amount} ${desc} expense" and I'll record it for you! 😊`;
        } else {
          reply = await generateGeneralResponse(message);
        }

        return {
          success: true,
          action: "GENERAL_CHAT",
          message: reply,
        };
      }

      // -------------------------------------------------------
      // Intent IS confirmed — validate expense fields
      // -------------------------------------------------------

      const validation = validateExpenses(addExpenseAction.expenses || []);

      if (!validation.isComplete) {

        savePendingConversation(userId, {
          actions,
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

    // =====================================================
    // Step 5: Filter out GENERAL_CHAT from actions array
    //         (handle mixed multi-intent)
    // =====================================================

    const executableActions = actions.filter(
      (a) => a.type !== "GENERAL_CHAT"
    );

    // =====================================================
    // Step 6: Execute all remaining actions
    // =====================================================

    const results = executableActions.length > 0
      ? await executeActions(executableActions, userId)
      : [];

    // =====================================================
    // Step 7: Handle GENERAL_CHAT part of multi-intent
    // =====================================================

    let generalChatReply = null;

    if (hasGeneralChat && !isOnlyGeneralChat) {
      generalChatReply = await generateGeneralResponse(message);
    }

    // =====================================================
    // Step 8: Build composite response message
    // =====================================================

    const messages = buildResponseMessages(results, generalChatReply);

    // =====================================================
    // Step 9: Return result
    // =====================================================

    // Single action, single result
    if (results.length === 1 && !generalChatReply) {
      const r = results[0];
      return {
        success: true,
        action: r.action,
        message: messages.join("\n\n"),
        data: results,
        ...(r.report ? { report: r.report } : {}),
        ...(r.pdf ? { pdf: r.pdf } : {}),
        ...(r.payload ? { payload: r.payload } : {}),
        ...(r.recommendation ? { recommendation: r.recommendation } : {}),
      };
    }

    // Multi-action result
    return {
      success: true,
      action: "MULTI_EXECUTED",
      message: messages.join("\n\n"),
      data: results,
    };

  } catch (error) {

    console.error("Groq Error:", error);

    throw new Error("Failed to process AI request.");
  }
};

// ============================================================
// buildResponseMessages
// Build an array of friendly message strings from results.
// ============================================================

const buildResponseMessages = (results, generalChatReply) => {

  const messages = [];

  for (const r of results) {

    if (!r.success) {
      messages.push(`⚠️ ${r.message || "An error occurred."}`);
      continue;
    }

    switch (r.action) {

      // Expense actions — executors now return a ready message
      case "ADD_EXPENSE":
      case "SEARCH_EXPENSE":
      case "TODAY_EXPENSES":
      case "WEEKLY_EXPENSES":
      case "MONTHLY_EXPENSES":
      case "CATEGORY_EXPENSES":
        messages.push(r.message || "✅ Action completed.");
        break;

      // Budget actions
      case "CREATE_BUDGET":
      case "UPDATE_BUDGET":
      case "DELETE_BUDGET":
      case "BUDGET_STATUS":
        messages.push(r.message || "✅ Budget action completed.");
        break;

      // Insight actions — executors now return a ready message
      case "COMPARE_MONTHS":
      case "DAILY_SPENDING_TREND":
        messages.push(r.message || "📊 Analysis complete.");
        break;

      case "MONTHLY_REPORT":
        messages.push(r.message || "📄 Report generated successfully.");
        break;

      case "FINANCIAL_GUIDANCE":
        messages.push(
          `${r.message || "💡 Here are your recommendations:"}\n\n${r.recommendation || ""}`
        );
        break;

      case "ASK_FOLLOWUP":
        messages.push(r.question || "Could you provide more details?");
        break;

      default:
        if (r.message) messages.push(r.message);
        break;
    }
  }

  if (generalChatReply) {
    messages.push(generalChatReply);
  }

  return messages.filter(Boolean);
};

// ============================================================
// buildCompareMessage — format compare result as text
// ============================================================

const buildCompareMessage = (data) => {
  if (!data) return "📊 Month comparison completed.";

  const arrow = data.difference >= 0 ? "⬆️" : "⬇️";
  const direction = data.difference >= 0 ? "more" : "less";
  const absDiff = Math.abs(data.difference).toFixed(2);
  const absPct = Math.abs(data.percentage).toFixed(1);

  return (
    `📊 **Month Comparison**\n` +
    `• Current Month: ₹${data.currentMonth.toFixed(2)}\n` +
    `• Previous Month: ₹${data.previousMonth.toFixed(2)}\n` +
    `• Change: ${arrow} ₹${absDiff} (${absPct}% ${direction})`
  );
};