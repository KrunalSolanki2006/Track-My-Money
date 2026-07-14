import { useContext } from "react";
import { ExpenseContext } from "../../Context/ExpenseContext.jsx";
import { BudgetContext } from "../../Context/BudgetContext.jsx";
import { CommonContext } from "../../Context/CommonContext.jsx";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";

function getMonthlyData(expenses, year, month) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const dailyTotals = {};
  let total = 0;

  expenses.forEach((e) => {
    const d = new Date(e.date);

    const day = d.getDate();
    dailyTotals[day] = (dailyTotals[day] || 0) + Number(e.amount);
  });

  const result = [];

  for (let day = 1; day <= daysInMonth; day++) {
    if (dailyTotals[day]) {
      total += dailyTotals[day];
    }

    result.push({
      day: day,
      spent: total,
    });
  }

  return result;
}

function MonthlySpendingChart() {
  const { expenseData } = useContext(ExpenseContext);
  const { budgetData } = useContext(BudgetContext);
  const { monthData, loadingExpense } = useContext(CommonContext);

  const [year, month] = monthData.split("-");
  const amount = budgetData?.totalBudget ?? 0;

  const data = getMonthlyData(expenseData, parseInt(year), parseInt(month) - 1);

  return (
  <div>
  
  {/* Header */}
  <div >
    
    <div className="mb-5">
      <h2 className="text-xl font-semibold tracking-tight text-[#111827] dark:text-white text-center">
        Monthly Spending
      </h2>
    </div>
  </div>

  {loadingExpense && isLoggedIn ? (
    <div className="w-full h-[280px] rounded-2xl bg-[#F3F4F6] dark:bg-[#222222] animate-pulse" />
  ) : (
    <div className="h-[280px] ">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          {/* Gradient */}
          <defs>
            <linearGradient
              id="expenseGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#3B82F6"
                stopOpacity={0.35}
              />

              <stop
                offset="70%"
                stopColor="#3B82F6"
                stopOpacity={0.08}
              />

              <stop
                offset="100%"
                stopColor="#3B82F6"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          {/* Grid */}
          <CartesianGrid
            vertical={false}
            strokeDasharray="4 4"
            stroke="#ECECEC"
          />

          {/* X Axis */}
          <XAxis
            dataKey="day"
            tickLine={false}
            axisLine={false}
            dy={10}
            tick={{
              fontSize: 12,
              fill: "#9CA3AF",
            }}
          />

          {/* Y Axis */}
         <YAxis
  width={60}
  domain={[0, amount]}
  tickFormatter={(v) => `₹${v}`}
  tickLine={false}
  axisLine={false}
  tick={{
    fontSize: 12,
    fill: "#9CA3AF",
  }}
/>

          {/* Tooltip */}
          <Tooltip
            cursor={{
              stroke: "#2563EB",
              strokeWidth: 1,
              strokeDasharray: "4 4",
            }}
            contentStyle={{
              borderRadius: "16px",
              border: "1px solid #E5E7EB",
              backgroundColor: "#FFFFFF",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              padding: "10px 14px",
            }}
            labelStyle={{
              color: "#6B7280",
              fontSize: 12,
              marginBottom: 4,
            }}
            formatter={(value) => [`₹${value}`, "Spent"]}
          />

          {/* Area */}
          <Area
            type="monotone"
            dataKey="spent"
            stroke="#2563EB"
            strokeWidth={3}
            fill="url(#expenseGradient)"
            fillOpacity={1}
            activeDot={{
              r: 5,
              strokeWidth: 0,
              fill: "#2563EB",
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )}
</div>
  );
}

export default MonthlySpendingChart;
