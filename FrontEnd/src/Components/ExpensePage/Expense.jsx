import SideManu from "../SideManu";
import { useState, useContext } from "react";
import { ExpenseContext } from "../../Context/ExpenseContext";
import { BudgetContext } from "../../Context/BudgetContext";
import { CommonContext } from "../../Context/CommonContext";
import AddExpense from "./AddExpense";
import { deleteExpenseData } from "../../Services/ExpenseService/ExpenseServices";
import { Categories } from "../Categories";
import table from "../../Images/table.png";
import Images from "../../Image";
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { Menu } from "lucide-react";
import { LayoutGrid } from "lucide-react";
import { formatValue } from "../../Utils/CommonFunction.js";
import CountUp from "react-countup";

function Expense() {
  const { expenseData, setExpenseData, loadingExpense } =
    useContext(ExpenseContext);
  const { loadingBudget } = useContext(BudgetContext);
  const { MonthDataValue, setOpen, open } = useContext(CommonContext);

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [categotyIcon, setcategoryIcon] = useState();
  const [searchTerm, setSearchTerm] = useState("");

  const CategotyObj = Categories.find((c) => c.name === selectedCategory);

  const Icon = CategotyObj?.icon;
  const color = CategotyObj?.color;

  const openAddForm = () => {
    setEditId(null);
    setShowForm(true);
  };

  const openEditForm = (id) => {
    setEditId(id);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditId(null);
  };

  const handleDelete = async (id) => {
    try {
      await deleteExpenseData(id);

      setExpenseData((prev) => prev.filter((exp) => exp.id !== id));
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  const formatDate = (date) => new Date(date).toLocaleDateString("en-IN");

  const filteredExpenses = expenseData.filter((item) => {
    const matchCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory ||
      selectedCategory === "";

    const search = searchTerm.toLowerCase();

    const matchText =
      item.category?.toLowerCase().includes(search) ||
      item.subCategory?.toLowerCase().includes(search) ||
      item.paymentMethod?.toLowerCase().includes(search);

    const matchAmount = item.amount?.toString().includes(search);

    const matchDate = formatDate(item.date).includes(search);

    const matchSearch = search === "" || matchText || matchAmount || matchDate;

    return matchCategory && matchSearch;
  });

  const totalMoney = filteredExpenses.reduce(
    (acc, item) => acc + item.amount,
    0,
  );

  return (
    <div className="flex w-full min-h-screen  landscape:overflow-x-auto dark:bg-[#0B0B0C] overflow-x-auto  bg-[#FFFFFF]">
      <SideManu></SideManu>

      <div className="flex-1 flex flex-col  sm:m-3">
        <div
          className=" 
    min-[900px]:static"
        >
          <div className="rounded-2xl border border-[#b1b1b1]  bg-[#FFFFFF] dark:bg-[#1A1A1A] dark:border-[#262626]  px-4 py-4 min-[900px]:px-6 min-[900px]:py-5">
            <div className="flex  items-center justify-between gap-3 ">
              <div className="flex gap-3">
                <button
                  className="min-[900px]:hidden  dark:border-[#262626] text-[#6B7280] m-2 mb-8"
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
                <div>
                  <h1 className="text-xl sm:text-3xl font-bold tracking-tight   text-[#111827] dark:text-[#F5F5F5] ">
                    Expense
                  </h1>
                  <p className="mt-1 text-sm sm:text-lg text-[#374151] dark:text-[#A1A1AA]">
                    <span className="text-[#374151] dark:text-[#C6C6C6]">
                      {MonthDataValue}
                    </span>
                    <span className="text-[#9CA3AF] dark:text-[#6B7280]">
                      {" "}
                      .
                    </span>
                    <span className="text-[#0015ff]  dark:text-[#3B82F6]">
                      {" "}
                    </span>
                    <CountUp
                      end={filteredExpenses.length}
                      formattingFn={(value) => formatValue(value)}
                      duration={0.8}
                      className="text-[#0015ff]  dark:text-[#3B82F6]"
                    />
                    <span className="text-[#0015ff]  dark:text-[#3B82F6]">
                      {" "}
                      Transaction
                    </span>
                    <span className="text-[#9CA3AF] dark:text-[#6B7280]">
                      {" "}
                      .
                    </span>
                    <span className="text-[#ff0000] dark:text-[#ff5959]">
                      {" "}
                      ₹{" "}
                    </span>
                    <CountUp
                      end={totalMoney}
                      formattingFn={(value) => formatValue(value)}
                      duration={0.8}
                      className="text-[#ff0000] dark:text-[#ff5959]"
                    />
                    <span className="text-[#ff0000] dark:text-[#ff5959]">
                      {" "}
                      total
                    </span>
                  </p>
                </div>
              </div>
              <button
                className="inline-flex items-center justify-center rounded-2xl border border-[#b1b1b1] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#1A1A1A] text-[#111827] dark:text-[#FAFAFA] px-4 py-2 text-sm sm:text-lg font-medium shadow-sm transition-all duration-200 hover:bg-[#F8F4F4] dark:hover:bg-[#2B2121] hover:border-[#836565] hover:-translate-y-[2px] active:scale-[0.98]"
                onClick={openAddForm}
              >
                Add Expense
              </button>
            </div>

            <div className="mt-5 flex flex-col min-[900px]:flex-row gap-3">
              <form action="/search" method="get" className="flex-1">
                <input
                  type="search"
                  placeholder="Search Expense"
                  className="border rounded-lg p-1 sm:px-4 sm:py-2 w-full  bg-[#FFFFFF] dark:bg-[#151515]  dark:border-[#262626] border-[#D6C2C2]  text-[#111827] dark:text-[#F5F5F5] focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] focus:border-[#6B4F4F]
                focus:outline-none hover:border-[#6B4F4F] transition duration-200  sm:placeholder:text-lg landscape:text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </form>

              <select
                className="border  rounded-md p-1 text-[#111827] dark:text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200
              appearance-none border-[#D6C2C2] dark:bg-[#1A1A1A] dark:border-[#262626]"
                name="category"
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">Select Category</option>
                {Categories.map((cat) => (
                  <option key={cat.name} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center gap-4">
          <div>
            {Icon ? (
              <span
                className={`w-12 h-12 p-0 rounded-full ${color} flex items-center justify-center`}
              >
                <Icon size={30} />
              </span>
            ) : (
              <span
                className={`w-12 h-12   rounded-full bg-[#E8D5D5] dark:bg-[#2A2222] text-[#6B4F4F] dark:text-[#D8B4B4] flex items-center justify-center`}
              >
                <LayoutGrid size={30} />
              </span>
            )}
          </div>
          <div
            className={`text-2xl sm:text-4xl bg-transparent  ${
              color || "text-[#6B4F4F] dark:text-[#D8B4B4]"
            } font-bold  mt-10 mb-10`}
          >
            {selectedCategory == "All" || selectedCategory === ""
              ? "All Categoty Expenses"
              : selectedCategory + " Expenses"}
          </div>
        </div>

        <div className="">
          {filteredExpenses.length === 0 ? (
            <div className=" flex flex-col items-center justify-center py-20 text-center">
              <Images photo={table} />
              <p className="mt-4 text-2xl font-semibold text-[#111827] dark:text-[#F5F5F5]">
                No expenses yet
              </p>
              <p className="mt-2 text-base sm:text-lg text-[#6B7280] dark:text-[#A3A3A3]">
                Start tracking your spending by adding your first expense
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto scrollbar-thin rounded-2xl border bg-[#FFFFFF] border-[#b1b1b1] dark:border-[#262626] dark:bg-[#151515]  ">
              <table className="min-w-full">
                <thead className="bg-[#F5EDED] dark:bg-[#1A1A1A] border-b border-[#F1F5F9] dark:border-[#262626]">
                  <tr>
                    <th className="px-2 py-2 landscape:px-1 landscape:py-1 text-left text-lg font-bold text-[#111827] dark:text-[#F0F0F0]">
                      DATE
                    </th>
                    <th className="px-2 py-2 landscape:px-1 landscape:py-1 text-left text-lg font-bold text-[#111827] dark:text-[#F0F0F0]">
                      CATEGORY
                    </th>
                    <th className="px-2 py-2 landscape:px-1 landscape:py-1 text-left text-lg font-bold text-[#111827] dark:text-[#F0F0F0]">
                      SUB CATEGOTY
                    </th>
                    <th className="px-2 py-2 landscape:px-1 landscape:py-1 text-left text-lg font-bold text-[#111827] dark:text-[#F0F0F0]">
                      PAYMENT
                    </th>
                    <th className="px-2 py-2 landscape:px-1 landscape:py-1 text-left text-lg font-bold text-[#111827] dark:text-[#F0F0F0]">
                      AMOUNT
                    </th>
                    <th className="px-2 py-2 landscape:px-1 landscape:py-1 text-left text-lg font-bold text-[#111827] dark:text-[#F0F0F0]">
                      ACTION
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredExpenses.map((item, index) => {
                    const catObj = Categories.find(
                      (c) => c.name === item.category,
                    );

                    const Icon = catObj?.icon;
                    const color = catObj?.color;

                    return (
                      <tr
                        key={index}
                        className="transition duration-200 hover:bg-[#F5EDED] dark:hover:bg-[#262626]"
                      >
                        <td className="px-4 py-2 text-lg/2 font-semibold text-[#111827] dark:text-[#F5F5F5]">
                          {new Date(item.date).toLocaleDateString("en-IN")}
                        </td>

                        <td className="px-4 py-2 text-lg/2 font-semibold text-[#111827] dark:text-[#F5F5F5]">
                          <div className="flex gap-3 items-center">
                            {Icon && (
                              <span
                                className={`w-7 h-7 rounded-2xl ${color} flex items-center justify-center`}
                              >
                                <Icon />
                              </span>
                            )}
                            <span>{item.category}</span>
                          </div>
                        </td>

                        <td className="px-4 py-2 text-lg/2 font-semibold text-[#111827] dark:text-[#F5F5F5]">
                          {item.subCategory}
                        </td>

                        <td className="px-4 py-2 text-lg/2 font-semibold text-[#111827] dark:text-[#F5F5F5]">
                          {item.paymentMethod}
                        </td>

                        <td className="px-4 py-2 text-lg/2 font-semibold text-[#111827] dark:text-[#F0F0F0]">
                          ₹ {item.amount}
                        </td>

                        <td className="px-4 py-3">
                          <div className="flex gap-3">
                            <button
                              className="w-10 h-8 rounded-lg flex items-center justify-center bg-[#8365651A] hover:bg-[#83656533] dark:bg-[#83656533] dark:hover:bg-[#83656555] text-[#836565] dark:text-[#A78686] transition duration-200"
                              onClick={() => openEditForm(item.id)}
                            >
                              <FaRegEdit className="w-5 h-5" />
                            </button>

                            <button
                              className="w-10 h-8 rounded-lg flex items-center justify-center bg-[#FF6B6B1A] hover:bg-[#FF6B6B33] dark:bg-[#FF6B6B1A] dark:hover:bg-[#FF6B6B33] text-[#FF6B6B] transition duration-200"
                              onClick={() => handleDelete(item.id)}
                            >
                              <MdDelete className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {showForm && <AddExpense id={editId} onClose={closeForm} />}
      </div>
    </div>
  );
}

export default Expense;
