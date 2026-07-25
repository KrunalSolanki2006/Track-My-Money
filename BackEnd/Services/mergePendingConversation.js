import {
  getPendingConversation,
  savePendingConversation,
  clearPendingConversation,
} from "./conversationState.js";

import { validateExpenses } from "../Utils/validateExpenses.js";
import { executeActions } from "./actionsExecutor.js";

export const mergePendingConversation = async (
  userId,
  userReply
) => {

  const pending = getPendingConversation(userId);

  if (!pending) {
    return {
      success: false,
      message: "No pending conversation found.",
    };
  }

  const actions = pending.actions;

  const addExpenseAction = actions.find(
    (action) => action.type === "ADD_EXPENSE"
  );

  if (!addExpenseAction) {
    clearPendingConversation(userId);

    return {
      success: false,
      message: "Pending expense not found.",
    };
  }

  // ==========================
  // Fill Missing Fields
  // ==========================

  for (const expense of addExpenseAction.expenses) {

    // Missing Description
    if (!expense.description) {

      expense.description = userReply;

      // Keep category null for now.
      // Later we can predict it using your ML model.
      break;
    }

    // Missing Amount
    if (expense.amount == null) {

      const match = userReply.match(/\d+/);

      if (match) {
        expense.amount = Number(match[0]);
      }

      break;
    }

    // Missing Date
    if (!expense.date) {

      expense.date = userReply;

      break;
    }

    // Missing Payment Method
    if (!expense.paymentMethod) {

      expense.paymentMethod = userReply;

      break;
    }

  }

  // ==========================
  // Validate Again
  // ==========================

  const validation = validateExpenses(
    addExpenseAction.expenses
  );

  if (!validation.isComplete) {

    pending.questions = validation.questions;

    savePendingConversation(userId, pending);

    return {
      success: true,
      action: "FOLLOWUP_REQUIRED",
      question: validation.questions[0],
    };
  }

  // ==========================
  // Save Everything
  // ==========================

  const results = await executeActions(
    actions,
    userId
  );

  clearPendingConversation(userId);

  return {
    success: true,
    action: "EXECUTED",
    message: "✅ All expenses have been added successfully.",
    data: results,
  };

};