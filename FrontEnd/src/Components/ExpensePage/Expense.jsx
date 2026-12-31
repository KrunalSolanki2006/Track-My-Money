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

import { Pencil, Trash2, X } from "lucide-react";
import { Menu } from "lucide-react";
import { LayoutGrid } from "lucide-react";
import { formatValue } from "../../Utils/CommonFunction.js";
import CountUp from "react-countup";

function Expense() {
  const { expenseData, setExpenseData } = useContext(ExpenseContext);

  console.log(expenseData);
  const { MonthDataValue, setOpen, open } = useContext(CommonContext);

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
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
      selectedCategory === "" ||
      item.category === selectedCategory;

    const search = searchTerm.trim().toLowerCase();

    // Supports populated groupId and a direct groupName field, if present
    const groupName =
      typeof item.groupId === "object" && item.groupId !== null
        ? item.groupId.name || ""
        : item.groupName || "";

    const matchText =
      item.category?.toLowerCase().includes(search) ||
      item.subCategory?.toLowerCase().includes(search) ||
      item.paymentMethod?.toLowerCase().includes(search) ||
      groupName.toLowerCase().includes(search);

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
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[#FFFFFF] dark:bg-[#0B0B0C]">
      <SideManu />

      <div className="flex-1 min-w-0 flex flex-col p-2 sm:p-3 lg:p-4 gap-3">
        {/* Header */}
        <div className="w-full">
          <div className="rounded-2xl border border-[#b1b1b1] bg-[#FFFFFF] dark:bg-[#1A1A1A] dark:border-[#262626] px-2 py-2 sm:px-3 sm:py-3 lg:px-4 lg:py-4">
            {/* Top section */}
            <div className="flex items-start sm:items-center justify-between">
              <button
                className="min-[900px]:hidden text-[#6B7280]  "
                onClick={() => setOpen(true)}
              >
                <Menu size={22} />
              </button>

              {open && (
                <div
                  className="fixed  z-10 bg-black/40 min-[900px]:hidden"
                  onClick={() => setOpen(false)}
                />
              )}

              <div className="flex min-w-0">
                {/* Mobile menu button */}

                {/* Mobile menu overlay */}

                {/* Title + summary */}
                <div className="min-w-0 ">
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#111827] dark:text-[#F5F5F5] ">
                    Expense
                  </h1>

                  <p className="mt-1 text-xs sm:text-base lg:text-lg leading-5 text-[#374151] dark:text-[#A1A1AA] flex  flex-col md:flex-row lg:flex-row">
                    <div>
                      <span className="text-[#374151] dark:text-[#C6C6C6]">
                        {MonthDataValue}
                      </span>

                      <span className="text-[#9CA3AF] dark:text-[#6B7280]">
                        {" "}
                        .
                      </span>
                    </div>

                    <div>
                      <CountUp
                        end={filteredExpenses.length}
                        formattingFn={(value) => formatValue(value)}
                        duration={0.8}
                        className="text-[#0015ff] dark:text-[#3B82F6]"
                      />

                      <span className="text-[#0015ff] dark:text-[#3B82F6]">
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
                    </div>
                  </p>
                </div>
              </div>

              {/* Add Expense */}
              <button
                className="shrink-0 inline-flex items-center justify-center rounded-xl sm:rounded-2xl border border-[#b1b1b1] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#1A1A1A] text-[#111827] dark:text-[#FAFAFA] px-3 py-2 sm:px-4 text-xs sm:text-base lg:text-lg font-medium shadow-sm transition-all duration-200 hover:bg-[#F8F4F4] dark:hover:bg-[#2B2121] hover:border-[#836565] hover:-translate-y-[2px] active:scale-[0.98]"
                onClick={openAddForm}
              >
                Add Expense
              </button>
            </div>

            {/* Search + Category */}
            <div className="mt-4 sm:mt-5 flex flex-col min-[900px]:flex-row gap-2 sm:gap-3">
              {/* Search */}
              <form action="/search" method="get" className="flex-1 min-w-0">
                <input
                  type="search"
                  placeholder="Search Expense"
                  className="border rounded-lg px-3 py-2 sm:px-4 sm:py-2 w-full min-w-0 bg-[#FFFFFF] dark:bg-[#151515] dark:border-[#262626] border-[#D6C2C2] text-[#111827] dark:text-[#F5F5F5] focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] focus:border-[#6B4F4F] focus:outline-none hover:border-[#6B4F4F] transition duration-200"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </form>

              {/* Category */}
              <select
                className="border rounded-md px-3 py-2 text-sm sm:text-base w-full min-[900px]:w-auto min-[900px]:min-w-[180px] text-[#111827] dark:text-[#FAFAFA] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200 appearance-none border-[#D6C2C2] dark:bg-[#1A1A1A] dark:border-[#262626]"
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

        {/* Category Heading */}
        <div className="flex justify-center items-center gap-2 sm:gap-4 px-2">
          <div>
            {Icon ? (
              <span
                className={`w-10 h-10 sm:w-12 sm:h-12 p-0 rounded-full ${color} flex items-center justify-center`}
              >
                <Icon size={24} className="sm:hidden" />
                <Icon size={30} className="hidden sm:block" />
              </span>
            ) : (
              <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#E8D5D5] dark:bg-[#2A2222] text-[#6B4F4F] dark:text-[#D8B4B4] flex items-center justify-center">
                <LayoutGrid size={24} className="sm:hidden" />
                <LayoutGrid size={30} className="hidden sm:block" />
              </span>
            )}
          </div>

          <div
            className={`text-xl sm:text-3xl lg:text-4xl text-center bg-transparent ${
              color || "text-[#6B4F4F] dark:text-[#D8B4B4]"
            } font-bold mt-6 sm:mt-8 mb-6 sm:mb-8`}
          >
            {selectedCategory == "All" || selectedCategory === ""
              ? "All Categoty Expenses"
              : selectedCategory + " Expenses"}
          </div>
        </div>

        {/* Expenses */}
        <div className="w-full min-w-0">
          {filteredExpenses.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 sm:py-20 px-4 text-center">
              <Images photo={table} />

              <p className="mt-4 text-xl sm:text-2xl font-semibold text-[#111827] dark:text-[#F5F5F5]">
                No expenses yet
              </p>

              <p className="mt-2 text-sm sm:text-base lg:text-lg text-[#6B7280] dark:text-[#A3A3A3] max-w-md">
                Start tracking your spending by adding your first expense
              </p>
            </div>
          ) : (
            <div
              className="
        w-full
    min-w-0
    max-h-[calc(100dvh-180px)]
    overflow-x-auto
    overflow-y-auto
    scrollbar-thin
    rounded-2xl
    border
    border-[#b1b1b1]
    bg-[#FFFFFF]
    dark:border-[#262626]
    dark:bg-[#151515]
      "
            >
              <table
                className="
           sticky
    top-0
    z-10
    bg-[#F5EDED]
    dark:bg-[#1A1A1A]
    border-b
    border-[#F1F5F9]
    dark:border-[#262626]
     w-full
    min-w-[650px]
    sm:min-w-[720px]
    md:min-w-[780px]
    lg:min-w-full
    border-collapse
        "
              >
                {/* ================= HEADER ================= */}
                <thead
                  className="
            sticky
    top-0
    z-10
    bg-[#F5EDED]
    dark:bg-[#1A1A1A]
    border-b
    border-[#F1F5F9]
    dark:border-[#262626]
          "
                >
                  <tr>
                    {/* DATE */}
                    <th
                      className="
                whitespace-nowrap
                px-2
                sm:px-3
                md:px-4
                py-2
                sm:py-3
                text-left
                text-xs
                sm:text-sm
                md:text-base
                lg:text-lg
                font-bold
                text-[#111827]
                dark:text-[#F0F0F0]
              "
                    >
                      DATE
                    </th>

                    {/* CATEGORY */}
                    <th
                      className="
                whitespace-nowrap
                px-2
                sm:px-3
                md:px-4
                py-2
                sm:py-3
                text-left
                text-xs
                sm:text-sm
                md:text-base
                lg:text-lg
                font-bold
                text-[#111827]
                dark:text-[#F0F0F0]
              "
                    >
                      CATEGORY
                    </th>

                    {/* SUB CATEGORY */}
                    <th
                      className="
                whitespace-nowrap
                px-2
                sm:px-3
                md:px-4
                py-2
                sm:py-3
                text-left
                text-xs
                sm:text-sm
                md:text-base
                lg:text-lg
                font-bold
                text-[#111827]
                dark:text-[#F0F0F0]
              "
                    >
                      SUB CATEGORY
                    </th>

                    <th className="whitespace-nowrap px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm md:text-base lg:text-lg font-bold text-[#111827] dark:text-[#F0F0F0]">
                      GROUP
                    </th>

                    {/* PAYMENT */}
                    <th
                      className="
                whitespace-nowrap
                px-2
                sm:px-3
                md:px-4
                py-2
                sm:py-3
                text-left
                text-xs
                sm:text-sm
                md:text-base
                lg:text-lg
                font-bold
                text-[#111827]
                dark:text-[#F0F0F0]
              "
                    >
                      PAYMENT
                    </th>

                    {/* AMOUNT */}
                    <th
                      className="
                whitespace-nowrap
                px-2
                sm:px-3
                md:px-4
                py-2
                sm:py-3
                text-left
                text-xs
                sm:text-sm
                md:text-base
                lg:text-lg
                font-bold
                text-[#111827]
                dark:text-[#F0F0F0]
              "
                    >
                      AMOUNT
                    </th>

                    {/* ACTION */}
                    <th
                      className="
                whitespace-nowrap
                px-2
                sm:px-3
                md:px-4
                py-2
                sm:py-3
                text-left
                text-xs
                sm:text-sm
                md:text-base
                lg:text-lg
                font-bold
                text-[#111827]
                dark:text-[#F0F0F0]
              "
                    >
                      ACTION
                    </th>
                  </tr>
                </thead>

                {/* ================= BODY ================= */}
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
                        className="
                  border-b
                  border-[#F1F5F9]
                  dark:border-[#262626]
                  transition
                  duration-200
                  hover:bg-[#F5EDED]
                  dark:hover:bg-[#262626]
                "
                      >
                        {/* DATE */}
                        <td
                          className="
                    whitespace-nowrap
                    px-2
                    sm:px-3
                    md:px-4
                    py-2
                    sm:py-3
                    text-xs
                    sm:text-sm
                    md:text-base
                    font-semibold
                    text-[#111827]
                    dark:text-[#F5F5F5]
                  "
                        >
                          {new Date(item.date).toLocaleDateString("en-IN")}
                        </td>

                        {/* CATEGORY */}
                        <td
                          className="
                    px-2
                    sm:px-3
                    md:px-4
                    py-2
                    sm:py-3
                    text-xs
                    sm:text-sm
                    md:text-base
                    font-semibold
                    text-[#111827]
                    dark:text-[#F5F5F5]
                  "
                        >
                          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
                            {Icon && (
                              <span
                                className={`
                          shrink-0
                          w-6
                          h-6
                          sm:w-7
                          sm:h-7
                          rounded-lg
                          sm:rounded-xl
                          ${color}
                          flex
                          items-center
                          justify-center
                        `}
                              >
                                <Icon size={14} className="sm:hidden" />

                                <Icon size={17} className="hidden sm:block" />
                              </span>
                            )}

                            <span className="whitespace-nowrap">
                              {item.category}
                            </span>
                          </div>
                        </td>

                        {/* SUB CATEGORY */}
                        <td
                          className="
                    whitespace-nowrap
                    px-2
                    sm:px-3
                    md:px-4
                    py-2
                    sm:py-3
                    text-xs
                    sm:text-sm
                    md:text-base
                    font-semibold
                    text-[#111827]
                    dark:text-[#F5F5F5]
                  "
                        >
                          {item.subCategory}
                        </td>

                        <td className="whitespace-nowrap px-2 sm:px-3 md:px-4 py-2 sm:py-3">
                          {item.groupId?.name ? (
                            <span className="inline-flex items-center rounded-md bg-[#8365651A] px-2 py-1 text-xs font-medium text-[#6B4F4F] dark:bg-[#83656533] dark:text-[#D8B4B4]">
                              {item.groupId.name}
                            </span>
                          ) : (
                            <span className="text-xs text-gray-500">—</span>
                          )}
                        </td>

                        {/* PAYMENT */}
                        <td
                          className="
                    whitespace-nowrap
                    px-2
                    sm:px-3
                    md:px-4
                    py-2
                    sm:py-3
                    text-xs
                    sm:text-sm
                    md:text-base
                    font-semibold
                    text-[#111827]
                    dark:text-[#F5F5F5]
                  "
                        >
                          {item.paymentMethod}
                        </td>

                        {/* AMOUNT */}
                        <td
                          className="
                    whitespace-nowrap
                    px-2
                    sm:px-3
                    md:px-4
                    py-2
                    sm:py-3
                    text-xs
                    sm:text-sm
                    md:text-base
                    font-semibold
                    text-[#111827]
                    dark:text-[#F0F0F0]
                  "
                        >
                          ₹ {item.amount}
                        </td>

                        {/* ACTION */}
                        <td
                          className="
                    px-2
                    sm:px-3
                    md:px-4
                    py-2
                    sm:py-3
                  "
                        >
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              title="Edit expense"
                              onClick={() => openEditForm(item.id)}
                              className="inline-flex items-center gap-1 rounded-lg border border-blue-200 px-2.5 py-2 text-xs font-medium text-blue-600 hover:bg-blue-50 disabled:opacity-50 dark:border-blue-900 dark:text-blue-400 dark:hover:bg-blue-950/30"
                            >
                              <Pencil size={14} />
                              Edit
                            </button>

                            <button
                              type="button"
                              title="Delete expense"
                              aria-label="Delete expense"
                              onClick={() => handleDelete(item.id)}
                              className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
                            >
                              <Trash2 size={14} />
                              Delete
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

        {/* Add / Edit Form */}
        {showForm && <AddExpense id={editId} onClose={closeForm} />}
      </div>
    </div>
  );
}

export default Expense;
