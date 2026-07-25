export const validateExpenses = (expenses) => {
  const questions = [];

  expenses.forEach((expense, index) => {
    const prefix =
      expenses.length > 1
        ? `Expense ${index + 1}: `
        : "";

    // Amount is mandatory
    if (expense.amount == null) {
      questions.push(
        `${prefix}How much did you spend?`
      );
    }

    // Description is mandatory
    if (!expense.description) {
      questions.push(
        `${prefix}What did you spend${expense.amount ? ` ₹${expense.amount}` : ""} on?`
      );
    }

    // Don't ask for category.
    // Your ML model will predict it.

    // Don't ask for date.
    // Default to "today" if not provided.

    // Don't ask for payment method.
    // Default to "Cash".
  });

  return {
    isComplete: questions.length === 0,
    questions,
  };
};