
import Expense from "../Models/expense.js";

export const createExpense = async (expenseData) => {
  let {
    amount,
    category,
    subCategory,
    date,
    paymentMethod,
    userId,
    groupId,
  } = expenseData;

  // If category is missing, use your existing ML model
  if (!category || category.trim() === "") {
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        description: subCategory,
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to predict expense category.");
    }

    const prediction = await response.json();
    category = prediction.category;
  }

  const expense = new Expense({
    amount,
    category,
    subCategory,
    date,
    paymentMethod,
    userId,
    groupId: groupId || null, 
  });

  await expense.save();

  

  return expense;
};
