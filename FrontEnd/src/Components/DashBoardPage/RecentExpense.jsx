import { useContext } from "react";
import { ExpenseContext } from "../../Context/ExpenseContext";
import { NavLink } from "react-router-dom";
import { Categories } from "../Categories";

function RecentExpense() {
  const { expenseData, loadingExpense } = useContext(ExpenseContext);

  const recentdata = [...expenseData]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  return (
    <>
      {loadingExpense && isLoggedIn
        ? [...Array(4)].map((_, index) => (
            <div
              key={index}
              className="flex justify-between p-3 pl-8 pr-8 animate-pulse"
            >
              <div className="flex gap-4 items-center">
                <div
                  className="w-10 h-10 bg-[#171717]/5
 backdrop-blur-sm  dark:bg-[#2A2A2A] rounded-2xl"
                ></div>

                <div className="space-y-2">
                  <div
                    className="h-4 w-24 bg-[#171717]/5
 backdrop-blur-sm  dark:bg-[#2A2A2A] rounded"
                  ></div>
                  <div
                    className="h-3 w-20 bg-[#171717]/5
 backdrop-blur-sm  dark:bg-[#2A2A2A] rounded"
                  ></div>
                </div>
              </div>

              <div
                className="h-4 w-16 bg-[#171717]/5
 backdrop-blur-sm  dark:bg-[#2A2A2A] rounded"
              ></div>
            </div>
          ))
        : recentdata.map((data) => {
            const catObj = Categories.find((c) => c.name === data.category);

            const date = new Date(data.date);
            const formatted = `${String(date.getDate()).padStart(2, "0")}-${String(
              date.getMonth() + 1,
            ).padStart(2, "0")}-${date.getFullYear()}`;

            const Icon = catObj?.icon;
            const color = catObj?.color;

            return (
              <div key={data.id}>
                <div className="flex justify-between p-3  lg:pl-8 lg:pr-8">
                  <div className="flex gap-4 items-center">
                    <p className={`p-2 rounded-2xl ${color}`}>
                      {Icon && <Icon size={25} />}
                    </p>

                    <div>
                      <div className="flex gap-2">
                        <p className="font-semibold text-lgtext-[#111827] dark:text-[#A1A1AA]">
                          {data.category}
                        </p>
                        <p className="hidden sm:block  font-semibold text-lgtext-[#111827] dark:text-[#A1A1AA]">
                          ({data.subCategory})
                        </p>
                      </div>

                      <p className="text-[#111827] dark:text-[#F0F0F0]">
                        {formatted}
                      </p>
                    </div>
                  </div>

                  <p className="text-[#DC2626] dark:text-[#F87171] font-semibold text-lg">
                    -₹ {data.amount}
                  </p>
                </div>
              </div>
            );
          })}

      <div className="flex">
        <NavLink
          to="/Expense"
          className="underline underline-offset ml-auto p-6 text-[#111827] dark:text-[#A1A1AA]"
        >
          View All
        </NavLink>
      </div>
    </>
  );
}

export default RecentExpense;
