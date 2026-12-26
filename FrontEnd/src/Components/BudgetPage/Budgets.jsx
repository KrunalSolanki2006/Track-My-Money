import SideManu from "../SideManu.jsx";
import Add_EditBudget from "./Add_EditBudget.jsx";
import { useContext, useEffect } from "react";
import HorizontalCharts from "../HorizontalCharts.jsx";
import { FaArrowTrendDown } from "react-icons/fa6";
import { FaArrowTrendUp } from "react-icons/fa6";
import statistics from "../../Images/statistics.png";
import Images from "../../Image.jsx";
import CountUp from "react-countup";
import { formatValue } from "../../Utils/CommonFunction.js";
import { BudgetContext } from "../../Context/BudgetContext.jsx";
import { CommonContext } from "../../Context/CommonContext.jsx";
import { ExpenseContext } from "../../Context/ExpenseContext.jsx";
import { Menu } from "lucide-react";

function Budgets() {
  const { totalExpense, loadingExpense } = useContext(ExpenseContext);
  const { budgetData, loadingBudget } = useContext(BudgetContext);
  const {
    isLoggedIn,
    MonthDataValue,
    setOpen,
    open,
    setIsCompactView,
    isCompactView,
    CurrentMonth,
  } = useContext(CommonContext);



  const amount = budgetData?.totalBudget ?? 0;

  useEffect(() => {
    const handleResize = () => {
      setIsCompactView(window.innerWidth < 1024);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex h-dvh w-full overflow-hidden dark:bg-[#0B0B0C] bg-[#FFFFFF] ">
      <SideManu />

      <div className="flex-1  sm:m-3 sm:border sm:border-[#b1b1b1] sm:dark:border-[#262626] dark:bg-[#0B0B0C] rounded-2xl w-full bg-[#FFFFFF]  overflow-y-auto ">
        <div className="flex gap-3 p-3">
          <button
            className="min-[900px]:hidden     rounded-xl dark:border-[#262626] text-[#6B7280]"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>

          {open && (
            <div
              className="fixed inset-0 bg-black/40   min-[900px]:hidden"
              onClick={() => setOpen(false)}
            />
          )}

          <h1 className="text-xl sm:text-3xl font-bold tracking-tight  text-[#111827] dark:text-[#F5F5F5]  ">
            Budget
          </h1>
        </div>

        <div className="rounded-xl border border-[#b1b1b1] dark:border-[#262626] m-3 p-3">
          <div className="flex  min-[900px]:flex-row justify-between">
            <div>
              <h2 className="text-lg sm:text-2xl font-bold tracking-tight  dark:text-[#F5F5F5] text-[#111827] ">
                {MonthDataValue}
              </h2>
              <h4 className="hidden sm:block dark:text-[#A1A1AA] sm:text-lg ">
                Set your monthly spending limit
              </h4>
            </div>

            {CurrentMonth && <Add_EditBudget />}
          </div>

          <div
            className="border  h-20 mt-6 rounded-xl flex items-center bg-[#FFFFFF]  dark:bg-[#151515]  dark:border-[#262626] w-full
          border-[#b1b1b1]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]"
          >
            <div className="flex items-center gap-4 px-5">
              <h1 className="text-2xl px-2 rounded bg-[#483f3f3e] dark:bg-[#FFFFFF0D]  text-[#111827] dark:text-[#F5F5F5] ">
                ₹
              </h1>
              <div>
                <p className="lg:text-lg dark:text-[#A1A1AA]">Monthly Budget</p>
                {loadingBudget ? (
                  <div className="h-6 w-24 mt-1 rounded bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
                ) : (
                  <h1 className="text-2xl font-bold dark:text-[#F5F5F5] text-[#111827]">
                    ₹{" "}
                    <CountUp
                      end={amount}
                      formattingFn={(value) =>
                        isCompactView
                          ? formatValue(value)
                          : value.toLocaleString("en-IN")
                      }
                      duration={0.8}
                    />
                  </h1>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2   gap-4 mt-5 w-full">
            <div
              className=" border  min-[900px]:h-32  rounded-xl p-4 bg-[#FFFFFF]  dark:bg-[#151515]  dark:border-[#262626] w-full
          border-[#b1b1b1]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]"
            >
              <FaArrowTrendDown
                className="text-2xl p-0.5 mb-1 text-[#ff0000] bg-[#ff00003a] dark:text-[#FF6B6B] 
             dark:bg-[#FF6B6B1A] rounded"
              />
              <p className="lg:text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                Total Spent
              </p>
              {loadingExpense ? (
                <div
                  className="h-6 w-24 mt-1 rounded bg-[#FFFFFF]/5
 backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "
                ></div>
              ) : (
                <h1 className="text-2xl tracking-tight lg:text-2xl font-bold text-[#ff0000]  dark:text-[#FF6B6B]">
                  ₹{" "}
                  <CountUp
                    end={totalExpense}
                    formattingFn={(value) =>
                      isCompactView
                        ? formatValue(value)
                        : value.toLocaleString("en-IN")
                    }
                    duration={0.8}
                  />
                </h1>
              )}
            </div>

            <div
              className="border   min-[900px]:h-32 rounded-xl p-4 bg-[#FFFFFF]  dark:bg-[#151515]  dark:border-[#262626] w-full
          border-[#b1b1b1]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]"
            >
              <FaArrowTrendUp className="text-2xl mb-1 p-0.5 text-[#00ff08] bg-[#09ff003a] dark:text-[#22C55E] dark:bg-[#22C55E1A] rounded" />
              <p className="lg:text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                Total Remaining
              </p>
              {loadingBudget || loadingExpense ? (
                <div
                  className="h-6 w-24 mt-1 rounded bg-[#FFFFFF]/5
 backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "
                ></div>
              ) : (
                <h1 className="text-2xl  tracking-tight lg:text-2xl font-bold text-[#00ff08]  dark:text-[#22C55E]">
                  ₹{" "}
                  <CountUp
                    end={amount - totalExpense}
                    formattingFn={(value) =>
                      isCompactView
                        ? formatValue(value)
                        : value.toLocaleString("en-IN")
                    }
                    duration={0.8}
                  />
                </h1>
              )}
            </div>
          </div>
        </div>

        <div className="border border-[#b1b1b1] dark:border-[#262626] rounded-xl mx-3 mt-5  mb-5 dark:bg-[#1A1A1A]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-2">
          {isLoggedIn && totalExpense ? (
            <>
              <h2 className="text-xl font-semibold tracking-tight mb-4 dark:text-[#F5F5F5] text-[#111827] text-center p-4">
                Spending Categories
              </h2>

              <div className="max-h-120 overflow-y-auto pr-2">
                <HorizontalCharts type="year" />
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col items-center gap-2 p-4 dark:bg-[#1A1A1A]">
                <Images photo={statistics} />
                <p className="text-2xl font-bold tracking-tight  dark:text-[#F5F5F5]">
                  No spending categories yet
                </p>
                <p className="text-[#6B7280] dark:text-[#A1A1AA]">
                  Your top spending categories will appear once you add expenses
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Budgets;
