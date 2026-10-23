import { createContext, useState, useEffect, useMemo } from "react";
import {
  getData,
  addExpenseData,
  updateExpenseData,
} from "../Services/ExpenseService/ExpenseServices";

export const ExpenseContext = createContext();

const ExpenseProvider = ({ children, monthData, isLoggedIn }) => {

  const [expenseData, setExpenseData] = useState([]);
  const [insights, setInsights] = useState({
  summaryInsights: {},
  categoryInsights: [],
  });

  const [loadingExpense, setLoadingExpense] = useState(true);

  console.log("Insights API Response:", insights);


  const totalExpense = useMemo(
    () =>
      Array.isArray(expenseData)
        ? expenseData.reduce(
            (sum, e) => sum + Number(e.amount || 0),
            0
          )
        : 0,
    [expenseData]
  );


  useEffect(() => {
  if (!isLoggedIn || !monthData) return;

  const loadExpenses = async () => {
    try {
      setLoadingExpense(true);

      const [year, month] = monthData.split("-");

      const { expenses, insights } = await getData(
        parseInt(year),
        parseInt(month)
      );

      setExpenseData(expenses);
      setInsights(insights);

    } catch (e) {
      console.error("Expense load error", e);
    } finally {
      setLoadingExpense(false);
    }
  };

  loadExpenses();
}, [monthData, isLoggedIn]);



  const handleAddExpense = async (expense) => {

    try {

      let saved;

      if (expense.id) {

        saved = await updateExpenseData(
          expense.id,
          expense
        );

        setExpenseData((prev) =>
          prev.map((e) =>
            e.id === saved.id ? saved : e
          )
        );

      } else {

        saved = await addExpenseData(expense);

        setExpenseData((prev) => [
          ...prev,
          saved,
        ]);
      }

    } catch (e) {
      console.error("Expense save error", e);
    }
  };

  return (

    <ExpenseContext.Provider
      value={{

        expenseData,
        setExpenseData,

        loadingExpense,

        totalExpense,

        handleAddExpense,

        insights, 
        setInsights,

      }}
    >

      {children}

    </ExpenseContext.Provider>
  );
};

export default ExpenseProvider;