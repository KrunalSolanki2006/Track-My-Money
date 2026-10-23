import { createContext, useState, useEffect } from "react";
import ExpenseProvider from "./ExpenseContext";
import BudgetProvider from "./BudgetContext";
import GoalProvider from "./GoalContext";

export const CommonContext = createContext();

const CommonProvider = ({ children }) => {

  const [monthData, setmonthData] = useState(() => sessionStorage.getItem("monthData") || "",);

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme : "dark";
  });

  const [MonthDataValue, setMonthDataValue] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [isCompactView, setIsCompactView] = useState(window.innerWidth < 1024);
  const [userName, setUserName] = useState("")
  const [userInfo, setUserInfo] = useState()

  
  const currentDate = new Date();

  const [CurrentMonth, SetCurrentMonth] = useState(true);
  const [CalenderMonthValue, setCalenderMonthValue] = useState(currentDate.getMonth() + 1);
  const [CalenderYearValue, setCalenderYearValue] = useState(new Date().getFullYear());



  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/account/status", {
          credentials: "include",
        });

        const data = await res.json();
        setUserName(data.user.name)
        setIsLoggedIn(data.isLoggedIn);
      } catch {
        setIsLoggedIn(false);
      } finally {
        setLoading(false);
      }
    };

    checkLogin();
  }, []);

  useEffect(() => {
    if (!monthData) {
      const today = new Date();

      const year = today.getFullYear();

      const month = String(today.getMonth() + 1).padStart(2, "0");

      const currentMonth = `${year}-${month}`;


      setmonthData(currentMonth);

      sessionStorage.setItem("monthData", currentMonth);

    

      return;
    }

    const [year, month] = monthData.split("-");


    const date = new Date(year, month - 1);
    const onlyYear = date.getFullYear();
    

    const formatted = date.toLocaleString("default", {
      month: "long",
      year: "numeric",
    });

    setMonthDataValue(formatted);
    setCalenderYearValue(onlyYear);
  }, [monthData]);

  useEffect(() => {
    if (theme === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <CommonContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,

        monthData,
        setmonthData,

        MonthDataValue,
        setMonthDataValue,

        theme,
        setTheme,

        loading,

        open,
        setOpen,

        isCompactView,
        setIsCompactView,

        CurrentMonth,
        SetCurrentMonth,

        CalenderMonthValue,
        setCalenderMonthValue,

        CalenderYearValue,
        setCalenderYearValue,

        userName,
        setUserName,
        userInfo, 
        setUserInfo
      }}
    >

  <ExpenseProvider monthData={monthData} isLoggedIn={isLoggedIn}>
    <BudgetProvider monthData={monthData} isLoggedIn={isLoggedIn}>
      <GoalProvider isLoggedIn={isLoggedIn}>
        {children}
      </GoalProvider>
    </BudgetProvider>
  </ExpenseProvider>


    </CommonContext.Provider>
  );
};

export default CommonProvider;
