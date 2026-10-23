import { useEffect, useState, useContext } from "react";
import { ExpenseContext } from "../Context/ExpenseContext";
import { BudgetContext } from "../Context/BudgetContext";
import { generateChartData } from "./ChartsData";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { formatValue } from "../Utils/CommonFunction";
import CountUp from "react-countup";
import { CommonContext } from "../Context/CommonContext";

export default function HorizontalCharts({
  limit,
  TotalAmountMonthBudget,
  type,
}) {
  const [animated, setAnimated] = useState(false);

  const { expenseData, YearExpenseData, loadingExpense, insights } =
    useContext(ExpenseContext);
  const { budgetData, loadingBudget } = useContext(BudgetContext);
  const { isCompactView } = useContext(CommonContext);


  let data;

  if (TotalAmountMonthBudget) {
    data = generateChartData(TotalAmountMonthBudget).sort(
      (a, b) => b.value - a.value,
    );
  } else {
    const amount = budgetData?.totalBudget ?? 0;

    data = generateChartData(expenseData, amount).sort(
      (a, b) => b.value - a.value,
    );
  }

  if (limit) data = data.slice(0, limit);

  useEffect(() => {
    requestAnimationFrame(() => setAnimated(true));
  }, []);

  const isLoading = loadingExpense || loadingBudget;

  return (
    <div className="w-full">
      {isLoading ? (
        <>
          {[...Array(3)].map((_, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between text-lg font-semibold mb-1">
                <span
                  className="h-5 w-24 bg-[#171717]/5
 backdrop-blur-sm  dark:bg-[#2A2A2A] rounded animate-pulse"
                ></span>
                <span
                  className="h-5 w-12 bg-[#171717]/5
 backdrop-blur-sm  dark:bg-[#2A2A2A] rounded animate-pulse"
                ></span>
              </div>

              <div
                className="w-full h-3 rounded-full bg-[#171717]/5
 backdrop-blur-sm  dark:bg-[#2A2A2A] overflow-hidden"
              >
                <div className="h-3 w-2/3 bg-gray-400 dark:bg-[#3A3A3A] animate-pulse"></div>
              </div>

              <p
                className="mt-1 h-4 w-32 bg-[#171717]/5
 backdrop-blur-sm  dark:bg-[#2A2A2A] rounded animate-pulse"
              ></p>
            </div>
          ))}
        </>
      ) : limit == 3 ? (
        <div className="flex flex-col gap-3">
              {data.map((item, index) => {
                const categoryInsight = insights?.categoryInsights?.find(
              (i) => i.category === item.name,
            );
            const amountText = categoryInsight?.available
              ? `₹${Number(categoryInsight.difference).toLocaleString("en-IN")}`
              : null;

            return (
              <div key={index} className="">
                <div className="flex justify-between text-lg font-semibold mb-1  text-[#0F0F0F] dark:text-[#F0F0F0]">
                  <div>
                    <span>{item.name}</span>
                   
                  </div>
                  <span>
                     ₹{" "}
                    <CountUp
                      end={item.value}
                      formattingFn={(value) =>
                        isCompactView
                          ? formatValue(value)
                          : value.toLocaleString("en-IN")
                      }
                      duration={0.5}
                    /></span>
                </div>

                <div className="w-full h-2 rounded-full bg-[#EAEAEA] dark:bg-[#0F0F0F] overflow-hidden">
                  <div
                    className="h-2 rounded-full transition-all duration-800"
                    style={{
                      width: animated ? `${item.percentage}%` : "0%",
                      backgroundColor: item.color,
                    }}
                  />
                </div>

                <div className="mt-1 flex items-center justify-between text-sm font-semibold text-[#0F0F0F] dark:text-[#A1A1AA]">
                  <span>{item.percentage}% of total budget</span>
                </div>
              </div>
            );
          })}
            
        </div>
      ) : (
        <>
          {data.map((item, index) => {
            const categoryInsight = insights?.categoryInsights?.find(
              (i) => i.category === item.name,
            );
            const amountText = categoryInsight?.available
              ? `₹${Number(categoryInsight.difference).toLocaleString("en-IN")}`
              : null;

            return (
              <div key={index} className="mb-4">
                <div className="flex justify-between text-lg font-semibold mb-1 text-[#0F0F0F] dark:text-[#F0F0F0]">
                    <div >
                    <span>{item.name}</span>
                    
                     {categoryInsight?.available && (
                      <div
                        className={`hidden sm:inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium w-fit ${categoryInsight.trend === "increase" ? "text-red-400" : "text-green-400"}`}
                      >
                        {" "}
                        {/* Arrow */}{" "}
                        {categoryInsight.trend === "increase" ? (
                          <TrendingUp className="h-3 w-3 text-red-400" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-green-400" />
                        )}{" "}
                        {/* Amount */}{" "}
                        <span
                          className={`font-semibold ${categoryInsight.trend === "increase" ? "text-red-400" : "text-green-400"}`}
                        >
                          {" "}
                          {amountText}{" "}
                        </span>
                        <span className="text-[#6B7280] dark:text-[#A1A1AA]">
                          {categoryInsight.trend === "increase"
                            ? "higher than"
                            : "lower than"}{" "}
                          {insights.comparisonLabel}
                        </span>
                      </div>
                    )}
                    </div>
                    
                  <span>
                     ₹{" "}
                    <CountUp
                      end={item.value}
                      formattingFn={(value) =>
                        isCompactView
                          ? formatValue(value)
                          : value.toLocaleString("en-IN")
                      }
                      duration={0.5}
                      />
                      </span>
                </div>

                
                {categoryInsight?.available && (
                      <div
                        className={`inline-flex lg:hidden items-center gap-1 rounded-full  text-xs font-medium w-fit ${categoryInsight.trend === "increase" ? "text-red-400" : "text-green-400"}`}
                      >
                        {" "}
                        {/* Arrow */}{" "}
                        {categoryInsight.trend === "increase" ? (
                          <TrendingUp className="h-3 w-3 text-red-400" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-green-400" />
                        )}{" "}
                        {/* Amount */}{" "}
                        <span
                          className={`font-semibold ${categoryInsight.trend === "increase" ? "text-red-400" : "text-green-400"}`}
                        >
                          {" "}
                          {amountText}{" "}
                        </span>
                        <span className="text-[#6B7280] dark:text-[#A1A1AA]">
                          {categoryInsight.trend === "increase"
                            ? "higher than"
                            : "lower than"}{" "}
                          {insights.comparisonLabel}
                        </span>
                      </div>
                    )}
                  

                <div className="w-full h-3 rounded-full bg-[#EAEAEA] dark:bg-[#0F0F0F] overflow-hidden">
                  <div
                    className="h-3 rounded-full transition-all duration-800"
                    style={{
                      width: animated ? `${item.percentage}%` : "0%",
                      backgroundColor: item.color,
                    }}
                  />
                </div>

                <div className="mt-1 flex items-center justify-between text-sm font-semibold text-[#0F0F0F] dark:text-[#A1A1AA]">
                  <span>{item.percentage}% of total budget</span>
                </div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
}
