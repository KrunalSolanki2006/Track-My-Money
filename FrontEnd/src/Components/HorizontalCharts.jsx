import { useEffect, useState, useContext } from "react";
import { ExpenseContext } from "../Context/ExpenseContext";
import { BudgetContext } from "../Context/BudgetContext";
import { generateChartData } from "./ChartsData";

export default function HorizontalCharts({
  limit,
  TotalAmountMonthBudget,
  type,
}) {
  const [animated, setAnimated] = useState(false);

  const { expenseData, YearExpenseData, loadingExpense } =
    useContext(ExpenseContext);
  const { budgetData, loadingBudget } = useContext(BudgetContext);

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
        <div className="rounded-2xl">
          <table className="w-full text-sm bg-transparent">
            <thead className="border-b border-[#b1b1b1] shadow-sm dark:border-[#262626]">
              <tr>
                <th className="px-2 py-1 lg:px-4 lg:py-2 landscape:px-1 landscape:py-1 text-left text-sm text-[#111827] dark:text-[#F0F0F0]">
                  Name
                </th>

                <th className="px-2 py-1 lg:px-4 lg:py-2  landscape:px-1 landscape:py-1 text-left text-sm  text-[#111827] dark:text-[#F0F0F0]">
                  Value
                </th>

                <th className="px-2 py-1 lg:px-4 lg:py-2  landscape:px-1 landscape:py-1 text-left text-sm  text-[#111827] dark:text-[#F0F0F0]">
                  % of Budget
                </th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, index) => (
                <tr
                  key={index}
                  className="border-b border-[#b1b1b1] shadow-sm dark:border-[#262626] hover:bg-[#83656510] dark:hover:bg-[#83656515] transition-colors duration-300"
                >
                  <td className="px-2 py-1 lg:px-4 lg:py-2  text-sm font-semibold text-[#111827] dark:text-[#F5F5F5]">
                    {item.name}
                  </td>

                  <td className="px-2 py-1 lg:px-4 lg:py-2  text-sm font-bold text-[#111827] dark:text-[#F5F5F5]">
                    ₹{item.value}
                  </td>

                  <td className="px-2 py-1 lg:px-4 lg:py-2  text-sm font-semibold text-[#111827]">
                    <div
                      className="text-center rounded-l-full rounded-r-full "
                      style={{
                        backgroundColor: item.color,
                      }}
                    >
                      {item.percentage}%
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <>
          {data.map((item, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between text-lg font-semibold mb-1 text-[#0F0F0F] dark:text-[#F0F0F0]  ">
                <span>{item.name}</span>
                <span>₹{item.value}</span>
              </div>

              <div className="w-full h-3 rounded-full bg-[#EAEAEA] dark:bg-[#0F0F0F] overflow-hidden">
                <div
                  className="h-3 rounded-full transition-all duration-800 "
                  style={{
                    width: animated ? `${item.percentage}%` : "0%",
                    backgroundColor: item.color,
                  }}
                />
              </div>

              <p className="text-sm mt-1 font-semibold text-[#0F0F0F] dark:text-[#A1A1AA] ">
                {item.percentage}% of total budget
              </p>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
