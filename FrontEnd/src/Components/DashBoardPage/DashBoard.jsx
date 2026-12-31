import SideManu from "../SideManu";
import AddExpense from "../ExpensePage/AddExpense";
import { useContext, useState } from "react";
import PieCharts from "./PieCharts";
import HorizontalCharts from "../HorizontalCharts";
import MonthlySpendingChart from "./MonthlySpendingChart";
import RecentExpense from "./RecentExpense";
import { FaArrowTrendDown } from "react-icons/fa6";
import { FaArrowTrendUp } from "react-icons/fa6";
import { IoWalletOutline } from "react-icons/io5";
import { FaRegCalendarAlt } from "react-icons/fa";
import Images from "../../Image";
import pie from "../../Images/pie-chart.png";
import line from "../../Images/line-chart.png";
import mostRecent from "../../Images/most-recent.png";
import statistics from "../../Images/statistics.png";
import top5Expense from "../../Images/top5Expense.png";
import Monthselecter from "./MonthSelector";
import DarkModeToggle from "../DarkModeToggle";
import CountUp from "react-countup";
import { useEffect } from "react";
import { BudgetContext } from "../../Context/BudgetContext.jsx";
import { CommonContext } from "../../Context/CommonContext.jsx";
import { ExpenseContext } from "../../Context/ExpenseContext.jsx";
import { Menu, X } from "lucide-react";
import TopExpense from "./TopExpense.jsx";
import InsightBadge from "../InsightBadge.jsx";
import { NavLink } from "react-router-dom";
import FloatingChatbot from "../AIAssistance/FloatingChatbot.jsx";

function DashBoard() {
  const { totalExpense, loadingExpense, insights } = useContext(ExpenseContext);
  const { budgetData, loadingBudget } = useContext(BudgetContext);
  const {
    isLoggedIn,
    MonthDataValue,
    open,
    setOpen,
    setIsCompactView,
    userName, 
    userInfo
  } = useContext(CommonContext);

  const [animated, setAnimated] = useState(false);
  const [showForm, setShowForm] = useState(false);


  const amount = budgetData?.totalBudget ?? 0;

  const openAddForm = () => setShowForm(true);

  const closeForm = () => setShowForm(false);

  useEffect(() => {
    setAnimated(true);
  }, []);

  function getDaysCount(input) {
    input = input.trim();

    // Case 1: Date range like "10 Jun – 24 Jun 2026"
    if (input.includes("–")) {
      const [startStr, endStr] = input.split("–").map((s) => s.trim());

      // Extract year from the end part
      const parts = endStr.split(" ");
      const year = parts.pop(); // last word is year
      const endDateStr = parts.join(" ") + " " + year;

      // If startStr doesn't include year, add it
      const startDateStr = startStr.includes(year)
        ? startStr
        : startStr + " " + year;

      const startDate = new Date(startDateStr);
      const endDate = new Date(endDateStr);

      if (isNaN(startDate) || isNaN(endDate)) return 0;

      const diffTime = endDate - startDate;
      return Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    }

    // Case 2: Month(s) + Year like "Feb, May 2026"
    const parts = input.split(" ");
    const year = parts.pop();
    const monthsPart = parts.join(" ");
    const months = monthsPart.split(",").map((m) => m.trim());

    let totalDays = 0;
    months.forEach((m) => {
      const date = new Date(`${m} ${year}`);
      if (!isNaN(date)) {
        const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0);
        totalDays += endOfMonth.getDate();
      }
    });

    return totalDays;
  }

  function getRemainingDays(input) {
    const today = new Date();

    // Case 1: Date range like "10 Jun – 24 Jun 2026"
    if (input.includes("–")) {
      const [startStr, endStr] = input.split("–").map((s) => s.trim());

      // Ensure both parts have a year
      const parts = endStr.split(" ");
      const year = parts.pop();
      const endDate = new Date(parts.join(" ") + " " + year);
      const startDate = new Date(
        startStr.includes(year) ? startStr : startStr + " " + year,
      );

      if (isNaN(startDate) || isNaN(endDate)) return 0;

      // Remaining days from today until endDate (if today is inside range)
      if (today >= startDate && today <= endDate) {
        const diffTime = endDate - today;
        return Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
      }
      return 0;
    }

    // Case 2: Month(s) + Year like "Feb, May 2026"
    const parts = input.split(" ");
    const year = parts.pop();
    const months = parts
      .join(" ")
      .split(",")
      .map((m) => m.trim());

    let totalDays = 0;
    months.forEach((m) => {
      const date = new Date(`${m} ${year}`);
      if (!isNaN(date)) {
        const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
        const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0);

        if (today > endOfMonth) {
          return; // skip past months
        } else if (today >= startOfMonth && today <= endOfMonth) {
          totalDays += endOfMonth.getDate() - today.getDate();
        } else {
          totalDays += endOfMonth.getDate();
        }
      }
    });

    return totalDays;
  }

  const getBudgetColor = (percent) => {
    if (isDark) {
      if (percent < 70) return "#4ADE80";
      if (percent < 90) return "#FBBF24";
      return "#F87171";
    } else {
      if (percent < 70) return "#22C55E";
      if (percent < 90) return "#F59E0B";
      return "#EF4444";
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setIsCompactView(window.innerWidth < 1024);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  let DataForProcess = (totalExpense / amount) * 100;

  if (isLoggedIn == false || !totalExpense || !amount) DataForProcess = 0;

  const isDark = document.documentElement.classList.contains("dark");

  const DayilyAvgAmount = totalExpense / getDaysCount(MonthDataValue);

  const label = insights.comparisonLabel || "";

  return (
    <div id="root" className="flex h-dvh w-full overflow-hidden dark:bg-[#0B0B0C] bg-[#FFFFFF]">
      <SideManu />

      <div className="bg-[#FFFFFF] sm:border rounded-2xl sm:border-[#b1b1b1] sm:dark:border-[#262626] dark:bg-[#0B0B0C] border border-[#b1b1b1] shadow-[0_2px_12px_rgba(15,23,42,0.04)] sm:m-3 mt-2 flex-1 flex flex-col p-2 sm:p-4 lg:p-5  overflow-hidden overflow-y-auto ">
        <div className="fixed top-0 left-0 right-0  min-[900px]:static landscape:relative bg-[#FFFFFF] dark:bg-[#0B0B0C] border-b border-[#F1F5F9] dark:border-[#262626] px-2 py-1 rounded-b-2xl sm:border-0 sm:rounded-none sm:px-0 sm:py-0 ">
          <div className="flex items-center  ">
            <button
              className="min-[900px]:hidden fixed landscape:absolute   rounded-2xl dark:border-[#262626] text-[#6B7280]"
              onClick={() => setOpen(true)}
            >
              <Menu size={22} />
            </button>

            {open && (
              <div
                className="fixed inset-0 bg-black/40  min-[900px]:hidden"
                onClick={() => setOpen(false)}
              />
            )}

            <div className="flex-1 ml-8 lg:mb-2 lg:ml-3">
              <h1 className="text-xl sm:text-3xl font-bold tracking-tight  text-[#111827] dark:text-[#FAFAFA]">
                Dashboard
              </h1>

              <p
                className="text-sm sm:text-xl tracking-tight font-bold text-[#6B7280]
            dark:text-[#A1A1AA]"
              >
                {MonthDataValue}
              </p>
            </div>

            <div className="flex gap-2">
              <div className="hidden min-[900px]:block">
                <DarkModeToggle />
              </div>

              <Monthselecter />

              <button
                className="inline-flex items-center justify-center rounded-2xl border border-[#b1b1b1] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#1A1A1A] text-[#111827] dark:text-[#FAFAFA] px-2 py-1 sm:px-4 sm:py-2 text-sm sm:text-lg font-medium shadow-sm transition-all duration-200 hover:bg-[#F8F4F4] dark:hover:bg-[#2B2121] hover:border-[#836565] hover:-translate-y-[2px] active:scale-[0.98]"
                onClick={openAddForm}
              >
                Add Expense
              </button>
            </div>
          </div>
        </div>

        <div className=" shadow-md border-b sm:border-[#b1b1b1] sm:dark:border-[#262626]"></div>

        <div className="mt-13 md:mt-4 md:mb-4 lg:mt-4 lg:mb-4 w-full ">
          <h1 className="text-[#111827] dark:text-[#FAFAFA] text-xl md:text-2xl lg:text-3xl font-bold">
            Welcome {userName || userInfo?.name || "User"}! 👋
            </h1>
          <p className="text-[#6B7280] dark:text-[#A1A1AA] text-sm">
            Everything you need to keep your finances on track.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6  pt-5  landscape:pt-2 min-[900px]:pt-0  w-full">
          <div className="min-[900px]:h-34  rounded-2xl border   flex flex-col justify-center pt-4 pl-4 pr-4 pb-2 bg-[#FFFFFF]  dark:bg-[#151515] border-[#b1b1b1] dark:border-[#262626]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
            <div className="flex gap-6">
              <IoWalletOutline className="p-2 w-12 h-12 mt-2 rounded-full bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#2A2A2A] text-[#0F0F0F] dark:text-[#F5F5F5]" />
              <div className="flex-1">
                <p className="lg:text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                  Total Budget
                </p>
                {loadingBudget && isLoggedIn ? (
                  <div className="h-6 w-24 mt-1 rounded bg-[#FFFFFF] backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
                ) : (
                  <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl  text-[#0F0F0F] dark:text-[#F5F5F5] truncate overflow-hidden whitespace-nowrap">
                    ₹{" "}
                    <CountUp
                      end={amount}
                      formattingFn={(value) =>
                         value.toLocaleString("en-IN")
                      }
                      duration={0.5}
                    />
                  </h1>
                )}
              </div>
            </div>
            {loadingBudget && isLoggedIn ? (
              <div className="h-4 w-32 mt-1 rounded bg-[#FFFFFF] backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
            ) : (
              <InsightBadge
                insight={insights.summaryInsights.totalBudget}
                label={insights.comparisonLabel}
                type="remaining"
              />
            )}
          </div>
          <div
            className="min-[900px]:h-34 rounded-2xl border  flex flex-col justify-center p-4 bg-[#FFFFFF]  dark:bg-[#151515]  dark:border-[#262626]
          border-[#b1b1b1]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]"
          >
            <div className="flex gap-6">
              <FaArrowTrendDown className="p-2 w-12 h-12 mt-2 rounded-full text-[#ff0000] dark:text-[#ff5959] bg-[#ff00003a] dark:bg-[#FF6B6B1A]" />
              <div>
                <p className="lg:text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                  Total Spent
                </p>
                {loadingExpense && isLoggedIn ? (
                  <div className="h-6 w-24 mt-1 rounded bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
                ) : (
                  <h1 className="w-full overflow-hidden whitespace-nowrap text-2xl font-semibold tracking-tight lg:text-3xl  text-[#ff0000] dark:text-[#ff5959]">
                    ₹{" "}
                    <CountUp
                      end={totalExpense}
                      formattingFn={(value) =>
                         value.toLocaleString("en-IN")
                      }
                      duration={0.5}
                    />
                  </h1>
                )}
              </div>
            </div>
            {loadingExpense && isLoggedIn ? (
              <div className="h-4 w-32 mt-1 rounded bg-[#FFFFFF] backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
            ) : (
              <InsightBadge
                insight={insights.summaryInsights.totalSpent}
                label={insights.comparisonLabel}
                type="remaining"
              />
            )}
          </div>
          <div className="min-[900px]:h-34 rounded-2xl border  flex flex-col justify-center p-4 bg-[#FFFFFF]  dark:bg-[#151515] border-[#b1b1b1] dark:border-[#262626]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
            <div className="flex gap-6">
              <FaArrowTrendUp className="p-2 w-12 h-12 mt-2 rounded-full text-[#00ff08] bg-[#09ff003a] dark:text-[#22C55E] dark:bg-[#22C55E1A] " />
              <div>
                <p className="lg:text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                  Total Remaining
                </p>
                {(loadingBudget || loadingExpense) && isLoggedIn ? (
                  <div className="h-6 w-24 mt-1 rounded bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
                ) : (
                  <>
                    <h1 className="text-3xl font-semibold tracking-tight lg:text-3xl text-[#00ff08]  dark:text-[#22C55E]">
                      ₹{" "}
                      <CountUp
                        end={amount - totalExpense}
                        formattingFn={(value) =>
                           value.toLocaleString("en-IN")
                        }
                        duration={0.5}
                      />
                    </h1>
                  </>
                )}
              </div>
            </div>
            {(loadingBudget || loadingExpense) && isLoggedIn ? (
              <div className="h-4 w-32 mt-1 rounded bg-[#FFFFFF] backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
            ) : (
              <InsightBadge
                insight={insights.summaryInsights.totalRemaining}
                label={insights.comparisonLabel}
                type="remaining"
              />
            )}
          </div>
          <div className=" min-[900px]:h-34 rounded-2xl border  flex flex-col justify-center p-4 bg-[#FFFFFF]  dark:bg-[#151515] border-[#b1b1b1] dark:border-[#262626]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
            <div className="flex gap-6">
              <FaRegCalendarAlt className="p-2 w-12 h-12 mt-2 rounded-full text-[#0015ff] bg-[#0011ff3a] dark:text-[#3B82F6] dark:bg-[#3B82F61A] " />
              <div>
                <p className="lg:text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                  Daily Average
                </p>
                {loadingExpense && isLoggedIn ? (
                  <div className="h-6 w-24 mt-1 rounded bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
                ) : (
                  <>
                    <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl text-[#0015ff]  dark:text-[#3B82F6] ">
                      ₹{" "}
                      <CountUp
                        end={DayilyAvgAmount}
                        formattingFn={(value) =>
                           value.toLocaleString("en-IN")
                        }
                        duration={0.5}
                        decimals={2}
                      />
                    </h1>
                  </>
                )}
              </div>
            </div>
            {loadingExpense && isLoggedIn ? (
              <div className="h-4 w-32 mt-1 rounded bg-[#FFFFFF] backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
            ) : (
              <InsightBadge
                insight={insights.summaryInsights.dailyAverage}
                label={insights.comparisonLabel}
                type="daily"
              />
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row  lg:flex-row gap-5">
          <div className="w-full rounded-2xl border border-[#b1b1b1] bg-[#FFFFFF] dark:bg-[#1A1A1A] dark:border-[#262626] mb-6 flex items-center justify-center  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333]">
            <div className="p-5 w-full flex-1">
              <div>
                <div className="flex flex-col text-sm ">
                  <p className="text-[22px] font-semibold text-[#111827] dark:text-white tracking-tight">
                    Budget Progress
                  </p>

                  <p className="text-[#6B7280] dark:text-[#A1A1AA] ">
                    {MonthDataValue.includes("–")
                      ? `${getRemainingDays(MonthDataValue)} days`
                      : `${getRemainingDays(MonthDataValue)} days Remaining`}
                  </p>
                </div>

                {(loadingBudget || loadingExpense) && isLoggedIn ? (
                  <>
                    <div className="w-full h-4 rounded-full bg-[#EAEAEA] dark:bg-[#0F0F0F] overflow-hidden">
                      <div className="h-full w-full animate-pulse bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#2A2A2A] " />
                    </div>

                    <div className="h-4 w-32 mt-1 rounded bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
                  </>
                ) : (
                  <>
                    <div className="w-full h-5 m-1 rounded-full  bg-[#EAEAEA] overflow-hidden dark:bg-[#0F0F0F]">
                      <div
                        className="h-5 rounded-full overflow-hidden transition-all duration-700 ease-out"
                        style={{
                          width: animated ? `${DataForProcess}%` : "0%",
                          backgroundColor: getBudgetColor(DataForProcess),
                          transition:
                            "width 0.6s ease-in-out, background-color 0.3s ease-in-out",
                        }}
                      />
                    </div>

                    <p className=" text-[#6B7280] dark:text-[#A1A1AA]   mt-1 lg:text-lg">
                       {Number(DataForProcess).toFixed(2)} % of total budget
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-col md:flex-row lg:flex-row gap-3">
            <div className="rounded-2xl border border-[#b1b1b1] dark:border-[#262626]  p-2 bg-[#FFFFFF] dark:bg-[#1A1A1A]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333]">
              {isLoggedIn && totalExpense ? (
                <PieCharts></PieCharts>
              ) : (
                <div className="flex flex-col items-center text-center gap-2">
                  <Images photo={pie} />
                  <p className="text-xl font-semibold tracking-tight font-boldracking-tight  text-[#111827] dark:text-[#F5F5F5]">
                    No expenses yet
                  </p>
                  <p className="text-[#6B7280] dark:text-[#A1A1AA] ">
                    Add your first expense to see your spending breakdown
                  </p>
                </div>
              )}
            </div>

            <div className="flex-1 rounded-2xl border border-[#b1b1b1] dark:border-[#262626]  p-2 bg-[#FFFFFF] dark:bg-[#1A1A1A]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] ">
              {isLoggedIn && totalExpense ? (
                <MonthlySpendingChart></MonthlySpendingChart>
              ) : (
                <div className="flex flex-col items-center gap-2 text-center">
                  <Images photo={line} />
                  <p className="text-xl font-semibold tracking-tight font-boldracking-tight  text-[#111827] dark:text-[#F5F5F5]">
                    No data yet
                  </p>
                  <p className="text-[#6B7280] dark:text-[#A1A1AA] ">
                    Start tracking expenseto see your spending trend
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col md:flex-row lg:flex-row mt-3 gap-3">

          <div className="rounded-2xl border border-[#b1b1b1] dark:border-[#262626] bg-[#FFFFFF] dark:bg-[#1A1A1A]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] w-full">
            {isLoggedIn && totalExpense ? (
              <>
                <TopExpense DailyAvgAmount={DayilyAvgAmount}></TopExpense>
              </>
            ) : (
              <div className="flex flex-col items-center text-center gap-2 p-4">
                <Images photo={top5Expense} />
                <p className="text-xl font-semibold tracking-tight font-boldracking-tight  text-[#111827] dark:text-[#F5F5F5]">
                  No top 5 expenses recorded
                </p>
                <p className="text-[#6B7280] dark:text-[#A1A1AA] ">
                  Add an expense to view your spending breakdown
                </p>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#b1b1b1] dark:border-[#262626] bg-[#FFFFFF] dark:bg-[#1A1A1A]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] w-full">
            {isLoggedIn && totalExpense ? (
              <div className="">
                <div className="flex justify-between p-2 mb-3">
                <h2 className="text-xl font-semibold   text-center text-[#111827] dark:text-[#F5F5F5]">
                  Recent Expenses
                </h2>
                 <div className="flex">
                        <NavLink
                          to="/Expense"
                          className=" ml-auto   text-[#111827] dark:text-[#A1A1AA]"
                        >
                          View All
                        </NavLink>
                        </div>
                      </div>
                <RecentExpense></RecentExpense>
              </div>
            ) : (
              <div className="flex flex-col items-center text-center gap-2 p-4">
                <Images photo={mostRecent} />
                <p className="text-xl font-semibold tracking-tight font-boldracking-tight  text-[#111827] dark:text-[#F5F5F5]">
                  No Recent expenses recorded
                </p>
                <p className="text-[#6B7280] dark:text-[#A1A1AA] ">
                  Add an expense to view your spending breakdown
                </p>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#b1b1b1] dark:border-[#262626] bg-[#FFFFFF] dark:bg-[#1A1A1A] p-2  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] w-full">
            {isLoggedIn && totalExpense ? (
              <>
              <div className="flex justify-between p-2 mb-3">
                <h2 className="text-xl font-semibold tracking-tight text-[#111827] dark:text-[#F5F5F5]">
                  Top 3 Spending Categories
                </h2>
                        <NavLink
                          to="/Budgets"
                          className=" text-[#111827] dark:text-[#A1A1AA]"
                        >
                          View All
                        </NavLink>
                        </div>
                      
                <div>
                  <HorizontalCharts limit={3} type="year"></HorizontalCharts>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center text-center gap-2 p-4">
                <Images photo={statistics} />
                <p className="text-xl font-semibold tracking-tight  text-[#111827] dark:text-[#F5F5F5]">
                  No spending categories yet
                </p>
                <p className="text-[#6B7280] dark:text-[#A1A1AA] ">
                  Your top spending categories will appear once you add expenses
                </p>
              </div>
            )}
          </div>
        </div>
        </div>
      </div>

      {showForm && <AddExpense id={null} onClose={closeForm} />}

      <FloatingChatbot/>
    </div>
  );
}

export default DashBoard;
