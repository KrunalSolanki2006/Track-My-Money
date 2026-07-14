import { createContext, useState, useEffect } from "react";
import { getBudget } from "../Services/BudgetService/BudgetServices";


export const BudgetContext = createContext();

const BudgetProvider = ({ children, monthData, isLoggedIn }) => {

  const [budgetData, setBudgetData] = useState([]);

  const [YearBudgetData, setYearBudgetData] = useState([]);

  const [loadingBudget, setLoadingBudget] = useState(true);

  useEffect(() => {

    if (!isLoggedIn || !monthData) return;

    const loadBudget = async () => {

      try {

        setLoadingBudget(true);
        
        const [year, month] = monthData.split("-");

        const budgets = await getBudget(
          parseInt(year),
          parseInt(month)
        );

        setBudgetData(budgets);

      } catch (e) {

        console.error("Budget load error", e);

      } finally {

        setLoadingBudget(false);

      }
    };

    loadBudget();

  }, [monthData, isLoggedIn]);

  return (

    <BudgetContext.Provider
      value={{

        budgetData,
        setBudgetData,

        YearBudgetData,
        setYearBudgetData,

        loadingBudget,

      }}
    >

      {children}

    </BudgetContext.Provider>
  );
};

export default BudgetProvider;