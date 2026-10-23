import { useContext, useMemo } from "react";
import { ExpenseContext } from "../../Context/ExpenseContext";
import { FaArrowUp } from "react-icons/fa";
import { formatValue } from "../../Utils/CommonFunction";
import CountUp from "react-countup";
import { CommonContext } from "../../Context/CommonContext";

function TopExpense({ DailyAvgAmount }) {
  const { expenseData } = useContext(ExpenseContext);
  const { isCompactView } = useContext(CommonContext);

  const topExpenseDays = useMemo(() => {
    if (!expenseData || expenseData.length === 0) return [];

    const grouped = expenseData.reduce((acc, item) => {
      const date = new Date(item.date).toISOString().split("T")[0];

      acc[date] = (acc[date] || 0) + Number(item.amount);

      return acc;
    }, {});

    const dailyExpenses = Object.entries(grouped).map(([date, total]) => ({
      date,
      total,
    }));

    const dailyAverage = DailyAvgAmount || 0;

    return dailyExpenses
      .sort((a, b) => b.total - a.total)
      .slice(0, 5)
      .map((item, index) => ({
        rank: index + 1,
        date: item.date,
        total: item.total,
        avgDiff: dailyAverage > 0 ? item.total / dailyAverage : 0,
      }));
  }, [expenseData, DailyAvgAmount]);

 
  return (
    <div className="">
      <div className="">
        <h2 className="text-xl font-semibold tracking-tight  p-2  mb-3 text-[#111827] dark:text-[#F5F5F5]">
          Top 5 Highest Expense Days
        </h2>
      </div>

      
      <div className="hidden sm:block w-full p-2 ">
        {/* Header */}
        <div
          className="
      grid 
      grid-cols-[70px_1.4fr_1fr_120px]
      items-center
      px-6
      border-[#ECECEC]
      dark:border-[#1F1F1F]
      bg-[#8365651A] dark:bg-[#83656533]
      text-sm
      font-semibold
      text-[#111827] 
      dark:text-[#A1A1AA]
      rounded-2xl
    "
        >
          <p>Rank</p>

          <p>Date</p>

          <p className="text-center">Total Spent</p>

          <p className="text-right">vs Daily Avg</p>
        </div>

        {/* Rows */}
        <div className="divide-y divide-[#F1F1F1] dark:divide-[#1A1A1A] ">
          {topExpenseDays.map((item) => (
            <div
              key={item.date}
              className="
          grid
          grid-cols-[70px_1.4fr_1fr_120px]
          items-center
          px-4 lg:px-4
          py-1.5
          transition-all
          duration-300
          hover:bg-[#FAFAFA]
          dark:hover:bg-[#141414]
          rounded-2xl
        "
            >
              {/* Rank */}
              <div className="flex items-center">
                <div
                  className={`
              w-5 h-5
              rounded-full
              flex items-center justify-center
              text-sm font-bold
              border
              ${
                item.rank === 1
                  ? "bg-yellow-400 text-black border-yellow-500 dark:bg-[#4A3B00] dark:text-[#FFD84D] dark:border-[#FFD84D]"
                  : item.rank === 2
                    ? "  text-black border-gray-400 dark:bg-[#2A2A2A] dark:text-[#E0E0E0] dark:border-[#4A4A4A]"
                    : item.rank === 3
                      ? "bg-orange-400 text-black border-orange-500 dark:bg-[#4A1F00] dark:text-[#FF9A4D] dark:border-[#FF9A4D]"
                      : "bg-[#F3F3F3] text-[#1A1A1A] border-[#D1D1D1] dark:bg-[#1A1A1A] dark:text-[#E5E5E5] dark:border-[#333333]"
              }
            `}
                >
                  {item.rank}
                </div>
              </div>

              {/* Date */}
              <div className="min-w-0">
                <p className="text-black dark:text-white truncate">
                  {new Date(item.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    
                  })}
                </p>
              </div>

              {/* Total */}
              <div className="flex justify-center">
                <p className="text-sm lg:text-base text-black dark:text-white">
                   ₹
                    <CountUp
                      end={item.total}
                      formattingFn={(value) =>
                        isCompactView
                          ? formatValue(value)
                          : value.toLocaleString("en-IN")
                      }
                      duration={0.5}
                    />
                  
                </p>
              </div>

              {/* Avg */}
              <div className="flex justify-end">
                <div
                  className="
              flex items-center gap-2
              px-3 py-1.5
              rounded-full
              bg-[#FFE8E9]
              dark:bg-[#2A0E0E]
            "
                >
                  <FaArrowUp
                    size={11}
                    className="text-[#F02D3C] dark:text-[#FF6B6B]"
                  />

                  <span
                    className="
                text-xs lg:text-sm
                font-semibold
                text-[#F02D3C]
                dark:text-[#FF6B6B]
              "
                  >
                    {item.avgDiff.toFixed(1)}x
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Mobile Cards */}
      <div className="sm:hidden space-y-1">
        {topExpenseDays.map((item) => (
          <div
            key={item.date}
            className="border border-[#EAEAEA] dark:border-[#1F1F1F] rounded-2xl p-3 bg-[#FFFFFF] dark:bg-[#121212] shadow-sm space-y-2"
          >
            {/* Top Section */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border
                ${
                  item.rank === 1
                    ? "bg-yellow-400 text-black border-yellow-500 dark:bg-[#4A3B00] dark:text-[#FFD84D] dark:border-[#FFD84D]"
                    : item.rank === 2
                      ? " text-black border-gray-400 dark:bg-[#2A2A2A] dark:text-[#E0E0E0] dark:border-[#4A4A4A]"
                      : item.rank === 3
                        ? "bg-orange-400 text-black border-orange-500 dark:bg-[#4A1F00] dark:text-[#FF9A4D] dark:border-[#FF9A4D]"
                        : "bg-[#F3F3F3] text-[#1A1A1A] border-[#D1D1D1] dark:bg-[#1A1A1A] dark:text-[#E5E5E5] dark:border-[#333333]"
                }`}
                >
                  {item.rank}
                </div>
                <div>
                  <p className="text-xs text-[#6B7280]">Date</p>
                  <p className="text-sm font-medium text-black dark:text-white">
                    {new Date(item.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-xs text-[#6B7280]">Total</p>
                <p className="text-lg font-bold text-black dark:text-white">
                   ₹
                    <CountUp
                      end={item.total}
                      formattingFn={(value) =>
                        isCompactView
                          ? formatValue(value)
                          : value.toLocaleString("en-IN")
                      }
                      duration={0.5}
                    />
                  
                </p>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="flex items-center justify-between pt-1 border-t border-[#ECECEC] dark:border-[#1F1F1F]">
              <p className="text-sm text-[#6B7280]">vs Daily Avg</p>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFE8E9] dark:bg-[#2A0E0E]">
                <FaArrowUp
                  size={14}
                  className="text-[#F02D3C] dark:text-[#FF6B6B]"
                />
                <span className="text-xs font-medium text-[#F02D3C] dark:text-[#FF6B6B]">
                  {item.avgDiff.toFixed(1)}x
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {topExpenseDays.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-sm text-[#6B7280]">No expense data found</p>
        </div>
      )}
    </div>
  );
}

export default TopExpense;