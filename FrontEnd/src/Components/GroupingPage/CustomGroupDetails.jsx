import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Menu,
  ArrowLeft,
  FolderKanban,
  Wallet,
  ReceiptText,
  Search,
  CalendarDays,
  CreditCard,
  Archive,
  RotateCcw,
  LoaderCircle,
  AlertCircle,
  ChevronDown,
} from "lucide-react";

import AddExpense from "../ExpensePage/AddExpense.jsx";

import { FiRepeat } from "react-icons/fi";
import { TbCategory2 } from "react-icons/tb";
import { FaLayerGroup } from "react-icons/fa";
import { FaArrowTrendDown } from "react-icons/fa6";
import CountUp from "react-countup";

import SideManu from "../SideManu";

import { Pencil, Trash2, X } from "lucide-react";

import { CommonContext } from "../../Context/CommonContext.jsx";
import {
  getCustomGroupById,
  updateCustomGroupStatus,
} from "../../Services/CustomeGroupService/CustomeGroupService.jsx";

import {
  updateExpenseData,
  deleteExpenseData,
} from "../../Services/ExpenseService/ExpenseServices.jsx";

const formatCurrency = (amount = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

const formatDate = (date) => {
  if (!date) return "—";

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getErrorMessage = (error) =>
  error?.message ||
  error?.data?.message ||
  (typeof error === "string" ? error : "Something went wrong.");

function CustomGroupDetails({ groupId, onBack }) {
  console.log("Group ID:", groupId);
  const { id } = useParams();
  const navigate = useNavigate();
  const { open, setOpen } = useContext(CommonContext);

  const [group, setGroup] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [statusLoading, setStatusLoading] = useState(false);

  const [editingExpense, setEditingExpense] = useState(null);
  const [savingExpense, setSavingExpense] = useState(false);
  const [deletingExpenseId, setDeletingExpenseId] = useState("");

  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [editExpenseId, setEditExpenseId] = useState(null);

  const handleEditExpense = (expense) => {
    setEditExpenseId(expense._id);
    setShowExpenseForm(true);
  };

  const [expenseForm, setExpenseForm] = useState({
    amount: "",
    category: "",
    subCategory: "",
    date: "",
    paymentMethod: "",
  });

  const openEditExpense = (expense) => {
    setEditingExpense(expense);
    setError("");

    const parsedDate = expense.date ? new Date(expense.date) : new Date();

    setExpenseForm({
      amount: String(expense.amount ?? ""),
      category: expense.category || "",
      subCategory: expense.subCategory || "",
      date: Number.isNaN(parsedDate.getTime())
        ? ""
        : [
            parsedDate.getFullYear(),
            String(parsedDate.getMonth() + 1).padStart(2, "0"),
            String(parsedDate.getDate()).padStart(2, "0"),
          ].join("-"),
      paymentMethod: expense.paymentMethod || "",
    });
  };

  const handleExpenseFormChange = (event) => {
    const { name, value } = event.target;

    setExpenseForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleDeleteExpense = async (expense) => {
    const confirmed = window.confirm(
      `Permanently delete this expense of ${formatCurrency(expense.amount)}?`,
    );

    if (!confirmed) return;

    setDeletingExpenseId(expense._id);
    setError("");

    try {
      await deleteExpenseData(expense._id);

      if (editingExpense?._id === expense._id) {
        setEditingExpense(null);
      }

      await loadGroup();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setDeletingExpenseId("");
    }
  };

  const loadGroup = useCallback(async () => {
    if (!groupId) {
      setError("Group ID is missing.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await getCustomGroupById(groupId);

      const receivedGroup = response?.group || response?.data?.group;

      const receivedExpenses =
        response?.expenses || response?.data?.expenses || [];

      if (!receivedGroup) {
        throw new Error("Group information was not returned by the server.");
      }

      setGroup(receivedGroup);
      setExpenses(Array.isArray(receivedExpenses) ? receivedExpenses : []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [groupId]);

  useEffect(() => {
    loadGroup();
  }, [loadGroup]);

  const totalSpent = useMemo(
    () =>
      expenses.reduce(
        (total, expense) => total + Number(expense.amount || 0),
        0,
      ),
    [expenses],
  );

  const categoryTotals = useMemo(() => {
    const totals = {};

    expenses.forEach((expense) => {
      const category = expense.category || "Uncategorized";
      totals[category] = (totals[category] || 0) + Number(expense.amount || 0);
    });

    return Object.entries(totals).sort((a, b) => b[1] - a[1]);
  }, [expenses]);

  const categories = useMemo(
    () =>
      [
        ...new Set(
          expenses.map((expense) => expense.category || "Uncategorized"),
        ),
      ].sort(),
    [expenses],
  );

  const filteredExpenses = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...expenses]
      .filter((expense) => {
        const category = expense.category || "Uncategorized";
        const description = expense.subCategory || "";
        const paymentMethod = expense.paymentMethod || "";

        const matchesSearch =
          !query ||
          category.toLowerCase().includes(query) ||
          description.toLowerCase().includes(query) ||
          paymentMethod.toLowerCase().includes(query) ||
          String(expense.amount || "").includes(query);

        const matchesCategory =
          categoryFilter === "all" || category === categoryFilter;

        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        const dateA = new Date(a.date || a.createdAt || 0).getTime();
        const dateB = new Date(b.date || b.createdAt || 0).getTime();

        return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
      });
  }, [expenses, search, categoryFilter, sortOrder]);

  const handleStatusChange = async () => {
    if (!group) return;

    const nextStatus = group.status === "archived" ? "active" : "archived";

    const confirmed = window.confirm(
      nextStatus === "archived"
        ? "Archive this group? Its existing expenses will remain available."
        : "Restore this group?",
    );

    if (!confirmed) return;

    setStatusLoading(true);
    setError("");

    try {
      const response = await updateCustomGroupStatus(group._id, nextStatus);

      // Supports either { group: updatedGroup } or { status: "archived" }.
      setGroup((current) => ({
        ...current,
        ...(response?.group || {}),
        status: response?.group?.status || response?.status || nextStatus,
      }));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setStatusLoading(false);
    }
  };

  return (
    <div className="flex h-dv w-full overflow-hidden bg-white dark:bg-[#0B0B0C]">
      <SideManu />

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 min-[900px]:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <main className="min-w-0 flex-1 p-2 sm:p-3 lg:p-4">
        <div className="min-h-[calc(100vh-16px)] rounded-2xl border border-gray-200 bg-white dark:border-[#262626] dark:bg-[#0B0B0C] ">
          <header className="flex items-start gap-3 border-b border-gray-200 p-4 dark:border-[#262626] sm:p-6">
            <button
              type="button"
              aria-label="Open sidebar"
              onClick={() => setOpen(true)}
              className="mt-1 rounded-lg p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-[#1A1A1A] min-[900px]:hidden"
            >
              <Menu size={22} />
            </button>

            <button
              type="button"
              aria-label="Back to custom groups"
              onClick={() => {
                if (onBack) {
                  onBack();
                } else {
                  navigate("/custom-groups");
                }
              }}
              className="mt-1 rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-100 dark:border-[#333] dark:text-gray-300 dark:hover:bg-[#1A1A1A]"
            >
              <ArrowLeft size={20} />
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="break-words text-2xl font-bold text-gray-900 dark:text-white sm:text-4xl">
                  {loading
                    ? "Loading group..."
                    : group?.name || "Group Details"}
                </h1>
                {group && (
                  <span
                    className={`rounded-full px-2.5 py-1 text-lg font-medium capitalize ${
                      group.status === "archived"
                        ? "bg-gray-100 text-gray-600 dark:bg-[#262626] dark:text-gray-300"
                        : "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
                    }`}
                  >
                    {group.status || "active"}
                  </span>
                )}
              </div>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                View all transactions and spending for this group.
              </p>
            </div>

            {group && (
              <button
                type="button"
                onClick={handleStatusChange}
                disabled={statusLoading}
                className="hidden items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 dark:border-[#333] dark:text-gray-300 dark:hover:bg-[#1A1A1A] sm:inline-flex"
              >
                {statusLoading ? (
                  <LoaderCircle size={16} className="animate-spin" />
                ) : group.status === "archived" ? (
                  <RotateCcw size={16} />
                ) : (
                  <Archive size={16} />
                )}
                {group.status === "archived" ? "Restore" : "Archive"}
              </button>
            )}
          </header>

          <div className="space-y-6 p-4 sm:p-6">
            {error && (
              <div
                role="alert"
                className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-300 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="flex items-center gap-2">
                  <AlertCircle size={18} />
                  {error}
                </span>
                <button
                  type="button"
                  onClick={loadGroup}
                  className="font-semibold underline"
                >
                  Retry
                </button>
              </div>
            )}

            {loading ? (
              <div className="flex min-h-64 items-center justify-center gap-3 text-gray-500 dark:text-gray-400">
                <LoaderCircle size={22} className="animate-spin" />
                Loading group details...
              </div>
            ) : group ? (
              <>
                {/* Group description */}
                <section className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-[#262626] dark:bg-[#151515] sm:flex-row sm:items-center sm:justify-between sm:p-5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      About this group
                    </p>
                    <p className="mt-2 break-words text-sm leading-6 text-gray-700 dark:text-gray-300">
                      {group.description || "No description added."}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <CalendarDays size={17} className="text-[#836565]" />
                    Created {formatDate(group.createdAt)}
                  </div>
                </section>

                {/* Summary */}
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  <div className="min-[900px]:h-28  rounded-2xl border   flex flex-col justify-center pt-4 pl-4 pr-4 pb-2 bg-[#FFFFFF]  dark:bg-[#151515] border-[#b1b1b1] dark:border-[#262626]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
                    <div className="flex gap-6">
                      <FaArrowTrendDown className="p-2 w-12 h-12 mt-2 rounded-full  backdrop-blur-sm text-[#ff0000] dark:text-[#ff5959] bg-[#ff00003a] dark:bg-[#FF6B6B1A] " />
                      <div className="flex-1">
                        <p className="lg:text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                          Total Group Spending
                        </p>
                        {loading ? (
                          <div className="h-6 w-24 mt-1 rounded bg-[#FFFFFF] backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
                        ) : (
                          <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl  text-[#ff0000] dark:text-[#ff5959] truncate overflow-hidden whitespace-nowrap">
                            {" "}
                            <CountUp
                              end={totalSpent}
                              formattingFn={(value) =>
                                value.toLocaleString("en-IN")
                              }
                              duration={0.5}
                            />
                          </h1>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="min-[900px]:h-28  rounded-2xl border   flex flex-col justify-center pt-4 pl-4 pr-4 pb-2 bg-[#FFFFFF]  dark:bg-[#151515] border-[#b1b1b1] dark:border-[#262626]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
                    <div className="flex gap-6">
                      <FiRepeat className="p-2 w-12 h-12 mt-2 rounded-full  backdrop-blur-sm bg-blue-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400 " />
                      <div className="flex-1">
                        <p className="lg:text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                          Total Transactions
                        </p>
                        {loading ? (
                          <div className="h-6 w-24 mt-1 rounded bg-[#FFFFFF] backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
                        ) : (
                          <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl  text-violet-600  dark:text-violet-400 truncate overflow-hidden whitespace-nowrap">
                            {" "}
                            <CountUp
                              end={expenses.length}
                              formattingFn={(value) =>
                                value.toLocaleString("en-IN")
                              }
                              duration={0.5}
                            />
                          </h1>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="min-[900px]:h-28  rounded-2xl border   flex flex-col justify-center pt-4 pl-4 pr-4 pb-2 bg-[#FFFFFF]  dark:bg-[#151515] border-[#b1b1b1] dark:border-[#262626]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
                    <div className="flex gap-6">
                      <TbCategory2 className="p-2 w-12 h-12 mt-2 rounded-full  backdrop-blur-sm bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 " />
                      <div className="flex-1">
                        <p className="lg:text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                          Categories Used
                        </p>
                        {loading ? (
                          <div className="h-6 w-24 mt-1 rounded bg-[#FFFFFF] backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
                        ) : (
                          <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl  text-blue-600  dark:text-blue-400 truncate overflow-hidden whitespace-nowrap">
                            {" "}
                            <CountUp
                              end={categoryTotals.length}
                              formattingFn={(value) =>
                                value.toLocaleString("en-IN")
                              }
                              duration={0.5}
                            />
                          </h1>
                        )}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Category breakdown */}
                <section className="rounded-2xl border border-gray-200 p-4 dark:border-[#262626] sm:p-5">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Category Breakdown
                  </h2>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    How spending is distributed across categories in this group.
                  </p>

                  {categoryTotals.length === 0 ? (
                    <p className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
                      No expenses have been added to this group yet.
                    </p>
                  ) : (
                    <div className="mt-5 space-y-5">
                      {categoryTotals.map(([category, amount]) => {
                        const percentage =
                          totalSpent > 0 ? (amount / totalSpent) * 100 : 0;

                        return (
                          <div key={category}>
                            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                              <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                                {category}
                              </span>
                              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                                {formatCurrency(amount)}
                                <span className="ml-2 text-xs font-normal text-gray-500">
                                  {percentage.toFixed(1)}%
                                </span>
                              </span>
                            </div>
                            <div className="h-2.5 overflow-hidden rounded-full bg-gray-100 dark:bg-[#262626]">
                              <div
                                className="h-full rounded-full bg-[#836565] transition-all"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>

                {/* Expenses */}
                <section className="min-w-0">
                  <div className="mb-4">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Group Expenses
                    </h2>
                  </div>

                  <div className="mb-4 flex flex-col gap-3 lg:flex-row">
                    <div className="relative min-w-0 flex-1">
                      <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search description, category, payment method..."
                        className="w-full rounded-xl border   py-3 pl-10 pr-4 text-sm bg-[#FFFFFF] dark:bg-[#151515] dark:border-[#262626] border-[#D6C2C2] text-[#111827] dark:text-[#F5F5F5] focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] focus:border-[#6B4F4F] focus:outline-none hover:border-[#6B4F4F] transition duration-200"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:w-auto">
                      <div className="relative">
                        <select
                          value={categoryFilter}
                          onChange={(event) =>
                            setCategoryFilter(event.target.value)
                          }
                          className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-3 py-3 pr-9 text-sm text-gray-700 outline-none focus:border-[#836565] dark:border-[#262626] dark:bg-[#1A1A1A] dark:text-gray-200"
                        >
                          <option value="all">All categories</option>
                          {categories.map((category) => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={16}
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                      </div>

                      <div className="relative">
                        <select
                          value={sortOrder}
                          onChange={(event) => setSortOrder(event.target.value)}
                          className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-3 py-3 pr-9 text-sm text-gray-700 outline-none focus:border-[#836565] dark:border-[#262626] dark:bg-[#1A1A1A] dark:text-gray-200"
                        >
                          <option value="newest">Newest first</option>
                          <option value="oldest">Oldest first</option>
                        </select>
                        <ChevronDown
                          size={16}
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                      </div>
                    </div>
                  </div>

                  {filteredExpenses.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-300 px-4 py-12 text-center dark:border-[#333]">
                      <ReceiptText
                        size={30}
                        className="mx-auto text-gray-400"
                      />
                      <p className="mt-3 font-semibold text-gray-800 dark:text-white">
                        No expenses found
                      </p>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Try changing your search or category filter.
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Mobile/tablet transaction cards */}
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:hidden">
                        {filteredExpenses.map((expense) => (
                          <ExpenseCard
                            key={expense._id}
                            expense={expense}
                            onEdit={openEditExpense}
                            onDelete={handleDeleteExpense}
                            deletingExpenseId={deletingExpenseId}
                          />
                        ))}
                      </div>

                      {/* Large screen table */}
                      <div className="hidden overflow-x-auto rounded-2xl border border-gray-200 dark:border-[#262626] xl:block">
                        <table className="w-full min-w-[760px] text-left text-sm">
                          <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500 dark:bg-[#151517] dark:text-gray-400">
                            <tr>
                              <th className="whitespace-nowrap px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm md:text-base lg:text-lg font-bold text-[#111827] dark:text-[#F0F0F0]">
                                Date
                              </th>
                              <th className=" whitespace-nowrap px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm md:text-base lg:text-lg font-bold text-[#111827] dark:text-[#F0F0F0]">
                                Category
                              </th>
                              <th className="whitespace-nowrap px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm md:text-base lg:text-lg font-bold text-[#111827] dark:text-[#F0F0F0]">
                                Description
                              </th>
                              <th className="whitespace-nowrap px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm md:text-base lg:text-lg font-bold text-[#111827] dark:text-[#F0F0F0]">
                                Payment
                              </th>
                              <th className="whitespace-nowrap px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-left text-xs sm:text-sm md:text-base lg:text-lg font-bold text-[#111827] dark:text-[#F0F0F0]">
                                Amount
                              </th>

                              <th className="whitespace-nowrap px-3 py-3 text-left text-sm font-bold text-[#111827] dark:text-[#F0F0F0]">
                                Action
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 dark:divide-[#262626]">
                            {filteredExpenses.map((expense) => (
                              <tr
                                key={expense._id}
                                className="transition hover:bg-gray-50 dark:hover:bg-[#151517]"
                              >
                                <td className="px-2 md:px-4 sm:px-3 py-2 sm:py-3 text-xs sm:text-sm md:text-base font-semibold text-[#111827] dark:text-[#F5F5F5]">
                                  {formatDate(expense.date)}
                                </td>
                                <td className="px-2 md:px-4 sm:px-3 py-2 sm:py-3 text-xs sm:text-sm md:text-base font-semibold text-[#111827] dark:text-[#F5F5F5]">
                                  {expense.category || "Uncategorized"}
                                </td>
                                <td className="px-2 md:px-4 sm:px-3 py-2 sm:py-3 text-xs sm:text-sm md:text-base font-semibold text-[#111827] dark:text-[#F5F5F5]">
                                  {expense.subCategory || "—"}
                                </td>
                                <td className="px-2 md:px-4 sm:px-3 py-2 sm:py-3 text-xs sm:text-sm md:text-base font-semibold text-[#111827] dark:text-[#F5F5F5]">
                                  {expense.paymentMethod || "—"}
                                </td>
                                <td className="px-2 md:px-4 sm:px-3 py-2 sm:py-3 text-xs sm:text-sm md:text-base font-semibold text-[#111827] dark:text-[#F5F5F5]">
                                  {formatCurrency(expense.amount)}
                                </td>

                                <td className="whitespace-nowrap px-3 py-3">
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      title="Edit expense"
                                      aria-label="Edit expense"
                                      onClick={() => handleEditExpense(expense)}
                                      className="inline-flex items-center gap-1 rounded-lg border border-blue-200 px-2.5 py-2 text-xs font-medium text-blue-600 hover:bg-blue-50 disabled:opacity-50 dark:border-blue-900 dark:text-blue-400 dark:hover:bg-blue-950/30"
                                    >
                                      <Pencil size={14} />
                                      Edit
                                    </button>

                                    <button
                                      type="button"
                                      title="Delete expense"
                                      aria-label="Delete expense"
                                      onClick={() =>
                                        handleDeleteExpense(expense)
                                      }
                                      disabled={
                                        deletingExpenseId === expense._id
                                      }
                                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
                                    >
                                      {deletingExpenseId === expense._id ? (
                                        <LoaderCircle
                                          size={14}
                                          className="animate-spin"
                                        />
                                      ) : (
                                        <Trash2 size={14} />
                                      )}
                                      Delete
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  )}
                </section>
              </>
            ) : (
              <div className="py-16 text-center">
                <FolderKanban size={32} className="mx-auto text-gray-400" />
                <h2 className="mt-4 font-semibold text-gray-900 dark:text-white">
                  Group not found
                </h2>
                <button
                  onClick={() => {
                    if (onBack) {
                      onBack();
                    } else {
                      navigate("/custom-groups");
                    }
                  }}
                  className="mt-4 rounded-xl bg-[#6B4F4F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#836565]"
                >
                  <ArrowLeft size={18} />
                  Back to Custom Groups
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
      {showExpenseForm && (
        <AddExpense
          id={editExpenseId}
          onClose={() => {
            setShowExpenseForm(false);
            setEditExpenseId(null);
            loadGroup();
          }}
        />
      )}
    </div>
  );
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-[#262626] dark:bg-[#111113] sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
          <p className="mt-2 break-words text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
            {value}
          </p>
        </div>
        <div className="shrink-0 rounded-xl bg-[#836565]/10 p-3 text-[#836565]">
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function ExpenseCard({ expense, onEdit, onDelete, deletingExpenseId }) {
  return (
    <article className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 dark:border-[#262626] dark:bg-[#111113]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="inline-flex max-w-full rounded-lg bg-[#836565]/10 px-2.5 py-1 text-xs font-medium text-[#836565]">
            <span className="truncate">
              {expense.category || "Uncategorized"}
            </span>
          </span>
          <p className="mt-2 break-words font-medium text-gray-900 dark:text-white">
            {expense.subCategory || "No description"}
          </p>
        </div>
        <p className="shrink-0 break-words text-right font-bold text-gray-900 dark:text-white">
          {formatCurrency(expense.amount)}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-gray-100 pt-3 text-xs text-gray-500 dark:border-[#262626] dark:text-gray-400">
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays size={14} />
          {formatDate(expense.date)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CreditCard size={14} />
          {expense.paymentMethod || "Payment not specified"}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2 border-t border-gray-100 pt-3 dark:border-[#262626]">
        <button
          type="button"
          onClick={() => onEdit(expense)}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-blue-200 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:border-blue-900 dark:text-blue-400 dark:hover:bg-blue-950/30"
        >
          <Pencil size={15} />
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(expense)}
          disabled={deletingExpenseId === expense._id}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
        >
          {deletingExpenseId === expense._id ? (
            <LoaderCircle size={15} className="animate-spin" />
          ) : (
            <Trash2 size={15} />
          )}
          Delete
        </button>
      </div>
    </article>
  );
}

export default CustomGroupDetails;
