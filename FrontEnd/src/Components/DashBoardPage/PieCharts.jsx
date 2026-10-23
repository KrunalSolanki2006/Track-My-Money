import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { useContext } from "react";
import { ExpenseContext } from "../../Context/ExpenseContext";
import { BudgetContext } from "../../Context/BudgetContext";
import { CommonContext } from "../../Context/CommonContext";
import { generateChartData } from "../ChartsData";
import { formatValue } from "../../Utils/CommonFunction.js";
import CountUp from "react-countup";


export default function PieCharts() {
  const { expenseData } = useContext(ExpenseContext);
  const { budgetData } = useContext(BudgetContext);
  const { loadingExpense,isCompactView } = useContext(CommonContext);

  const amount = budgetData?.totalBudget ?? 0;

  const data = generateChartData(expenseData, amount);
  const total = data.reduce((s, i) => s + i.value, 0);

  return (
<div className="w-fit p-2" >

    <h2 className="text-xl font-semibold text-[#111827] dark:text-[#F5F5F5]  mb-5">
      Spending by Category
    </h2>

  
  {loadingExpense && isLoggedIn ? (
    <div className="flex flex-col lg:flex-row items-center gap-8 animate-pulse">
      
      {/* Chart Skeleton */}
      <div className="w-44 h-44 rounded-full bg-[#F3F4F6] dark:bg-[#1F1F1F]" />

      {/* List Skeleton */}
      <div className="flex-1 w-full space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#E5E7EB] dark:bg-[#2A2A2A]" />
              <div className="h-3 w-24 rounded bg-[#E5E7EB] dark:bg-[#2A2A2A]" />
            </div>

            <div className="h-3 w-12 rounded bg-[#E5E7EB] dark:bg-[#2A2A2A]" />
          </div>
        ))}
      </div>
    </div>
  ) : (
    <div className="flex flex-col lg:flex-row items-center w-fit">
      
      {/* Pie Chart */}
      <div className="relative w-[250px] h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius="65%"
              outerRadius="85%"
              paddingAngle={2}
              stroke="none"
            >
              {data.map((e) => (
                <Cell key={e.name} fill={e.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">
            Total
          </p>

          <h2 className="text-2xl font-bold text-[#111827] dark:text-white">
             ₹
                    <CountUp
                      end={total}
                      formattingFn={(value) =>
                        isCompactView
                          ? formatValue(value)
                          : value.toLocaleString("en-IN")
                      }
                      duration={0.5}
                    />
          
          </h2>
        </div>
      </div>

      {/* Category List */}
      <div className="w-60 max-h-60 p-3 space-y-3 overflow-y-auto">
        {data.map((item, i) => (
          <div
            key={i}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />

              <p className="text-sm text-[#111827] dark:text-[#E5E7EB]">
                {item.name}
              </p>
            </div>

            

            <p className="text-sm font-medium text-[#111827] dark:text-white">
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
              
            </p>
          </div>
        ))}
      </div>
    </div>
  )}
</div>
);
}