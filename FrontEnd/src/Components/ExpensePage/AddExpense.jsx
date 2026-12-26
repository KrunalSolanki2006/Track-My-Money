import { useState, useContext, useEffect } from "react";
import { RxCross2 } from "react-icons/rx";
import { ExpenseContext } from "../../Context/ExpenseContext";
import { CommonContext } from "../../Context/CommonContext";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import FormAnimation from "../FormAnimation";
import { TiDelete } from "react-icons/ti";
import { motion, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import { getCustomGroups } from "../../Services/CustomeGroupService/CustomeGroupService.jsx";

function AddExpense({ id, onClose }) {
  const { handleAddExpense, expenseData } = useContext(ExpenseContext);
  const { isLoggedIn, CalenderMonthValue, CalenderYearValue } =
    useContext(CommonContext);

  const [error, setError] = useState("");
  const [customGroups, setCustomGroups] = useState([]);
  const [expenseType, setExpenseType] = useState("regular");
  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [groupsLoading, setGroupsLoading] = useState(false);

  const emptyExpense = {
    amount: "",
    subCategory: "",
    date: "",
    paymentMethod: "",
  };

  // Single expense for EDIT mode
  const [Expensedata, setExpensedata] = useState(emptyExpense);

  // Multiple expenses for ADD mode
  const [expenses, setExpenses] = useState([emptyExpense]);

  const item = expenseData.find((data) => data.id == id);

  // Load active custom groups for the optional group selector
  useEffect(() => {
    let cancelled = false;

    const loadCustomGroups = async () => {
      setGroupsLoading(true);
      try {
        const response = await getCustomGroups("active");
        const list = Array.isArray(response)
          ? response
          : response?.groups || response?.data?.groups || [];
        if (!cancelled) setCustomGroups(list);
      } catch (err) {
        console.error("Failed to load custom groups:", err);
        if (!cancelled) setCustomGroups([]);
      } finally {
        if (!cancelled) setGroupsLoading(false);
      }
    };

    if (!id) loadCustomGroups();
    return () => {
      cancelled = true;
    };
  }, [id]);

  // Load edit data
  useEffect(() => {
    if (item) {
      setExpensedata({
        amount: item.amount,
        subCategory: item.subCategory,
        date: item.date?.split("T")[0] || "",
        paymentMethod: item.paymentMethod,
      });
    } else {
      setExpensedata(emptyExpense);
      setExpenses([emptyExpense]);
      setExpenseType("regular");
      setSelectedGroupId("");
    }
  }, [id, item]);

  const expenseContainerRef = useRef(null);

  // ---------------- EDIT MODE ----------------
  const handleChange = (e) => {
    setExpensedata({
      ...Expensedata,
      [e.target.name]: e.target.value,
    });
  };

  const handleDateChange = (date) => {
    const localDate = `${date.getFullYear()}-${String(
      date.getMonth() + 1,
    ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

    setExpensedata({
      ...Expensedata,
      date: localDate,
    });
  };

  // ---------------- ADD MODE ----------------
  const handleMultiChange = (index, e) => {
    const updated = [...expenses];
    updated[index][e.target.name] = e.target.value;
    setExpenses(updated);
  };

  const handleMultiDateChange = (index, date) => {
    const localDate = `${date.getFullYear()}-${String(
      date.getMonth() + 1,
    ).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

    const updated = [...expenses];
    updated[index].date = localDate;
    setExpenses(updated);
  };

  // ---------------- HELPERS ----------------
  const addMoreExpense = () => {
    setError("");

    setExpenses((prev) => {
      const updated = [...prev, { ...emptyExpense }];

      // Scroll after DOM updates
      setTimeout(() => {
        if (expenseContainerRef.current) {
          expenseContainerRef.current.scrollTo({
            top: expenseContainerRef.current.scrollHeight,
            behavior: "smooth",
          });
        }
      }, 100);

      return updated;
    });
  };

  const removeExpense = (index) => {
    if (expenses.length === 1) return;

    setError("");
    setExpenses((prev) => prev.filter((_, i) => i !== index));
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLoggedIn) return;

    setError("");

    try {
      // =================================================
      // EDIT EXPENSE (ONLY ONE EXPENSE)
      // =================================================
      if (item) {
        if (Number(Expensedata.amount) <= 0) {
          setError("Amount must be greater than 0");
          return;
        }

        if (
          !Expensedata.subCategory ||
          !Expensedata.date ||
          !Expensedata.paymentMethod
        ) {
          setError("Please fill all fields");
          return;
        }

        await handleAddExpense({
          ...Expensedata,
          id,
          // Preserve the existing group association when editing.
          groupId: item?.groupId?._id || item?.groupId || null,
        });

        setExpensedata(emptyExpense);
      }

      // =================================================
      // ADD MULTIPLE EXPENSES
      // =================================================
      else {
        if (expenseType === "group" && !selectedGroupId) {
          setError("Please select a custom group first.");
          return;
        }

        const validExpenses = expenses.filter(
          (exp) =>
            exp.amount &&
            Number(exp.amount) > 0 &&
            exp.subCategory?.trim() &&
            exp.date &&
            exp.paymentMethod,
        );

        if (validExpenses.length === 0) {
          setError("Please add at least one valid expense");
          return;
        }

        // The selected group is chosen once and applied to every expense in this batch.
        for (const expense of validExpenses) {
          await handleAddExpense({
            ...expense,
            groupId: expenseType === "group" ? selectedGroupId : null,
          });
        }

        // Reset form after successful add
        setExpenses([emptyExpense]);
        setExpenseType("regular");
        setSelectedGroupId("");
      }

      // Close modal after success
      onClose();
    } catch (err) {
      console.error("Save expense error:", err);
      setError(err?.message || "Failed to save expense");
    }
  };

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-sm z-50"
      />

      <FormAnimation show={true}>
        <form
          onSubmit={handleSubmit}
          onClick={(e) => e.stopPropagation()}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#111827] dark:text-[#FAFAFA] z-[100] p-4 min-[500px]:p-6 min-[900px]:p-8 bg-[#FFFFFF] dark:bg-[#000000] rounded-2xl dark:border-[#674646] border-[#836565] border-2 w-[95vw] max-w-[520px] max-h-[100vh] overflow-hidden flex flex-col"
        >
          <div className="flex items-start gap-3 pr-8">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white sm:text-xl">
                {item ? "Edit Your Expense" : "Add Your Expense"}
              </h2>
            </div>
            <div
              onClick={onClose}
              className="absolute top-3 right-3 cursor-pointer"
            >
              <RxCross2 className="w-7 h-7 rounded-full p-1 text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200" />
            </div>
          </div>

          <div
            ref={expenseContainerRef}
            className="mt-6 overflow-y-auto pr-1 flex-1 custom-scrollbar"
          >
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-300 dark:border-red-700 p-2 rounded mb-4">
                <p className="text-red-600 dark:text-red-400 text-sm">
                  {error}
                </p>
              </div>
            )}

            {/* ---------------- EDIT MODE ---------------- */}
            {item ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-base font-semibold mb-1">Amount</p>
                    <input
                      type="number"
                      name="amount"
                      value={Expensedata.amount}
                      onChange={handleChange}
                      placeholder="Enter Amount"
                      className="border px-3 py-2 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA]"
                      required
                    />
                  </div>

                  <div>
                    <p className="text-base font-semibold mb-1">Date</p>
                    <DatePicker
                      selected={
                        Expensedata.date
                          ? new Date(Expensedata.date + "T00:00:00")
                          : null
                      }
                      onChange={handleDateChange}
                      dateFormat="yyyy-MM-dd"
                      placeholderText="Select date"
                      className="border px-3 py-2 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA]"
                    />
                  </div>
                </div>

                <div>
                  <p className="text-base font-semibold mb-1">
                    Short Description
                  </p>
                  <input
                    type="text"
                    name="subCategory"
                    value={Expensedata.subCategory}
                    onChange={handleChange}
                    placeholder="Enter short description"
                    className="border px-3 py-2 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA]"
                    required
                  />
                </div>

<div className="mt-4">
  <p className="text-base font-semibold mb-2 text-gray-700 dark:text-[#FAFAFA]">
    Payment Method
  </p>

  <div className="flex flex-wrap items-center gap-6">
    {["Cash", "Card", "Online"].map((method) => (
      <label
        key={method}
        className="flex items-center gap-2 cursor-pointer text-gray-700 dark:text-[#FAFAFA]"
      >
        <input
          type="radio"
          name="paymentMethod"
          value={method}
          checked={Expensedata.paymentMethod === method}
          onChange={handleChange}
          required
          className="h-4 w-4 accent-[#836565] cursor-pointer"
        />
        <span className="select-none">{method}</span>
      </label>
    ))}
  </div>
</div>



              </div>
            ) : (
              /* ---------------- ADD MODE ---------------- */
              <div className="space-y-2">
                {/* Choose Regular Expense or Group Expense before entering expenses. */}
                <div className="space-y-3 rounded-xl border border-[#836565]/30 bg-[#836565]/5 p-3 dark:border-[#674646]/50 dark:bg-[#1A1A1A]">
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                    Expense Type
                  </p>

                  <div
                    className="grid grid-cols-2 gap-2"
                    role="group"
                    aria-label="Expense type"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setExpenseType("regular");
                        setSelectedGroupId("");
                        setError("");
                      }}
                      aria-pressed={expenseType === "regular"}
                      className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                        expenseType === "regular"
                          ? "border-[#6B4F4F] bg-[#6B4F4F] text-white shadow-sm"
                          : "border-[#D6C2C2] bg-white text-gray-700 hover:border-[#836565] dark:border-[#3A2F2F] dark:bg-[#171717] dark:text-gray-200"
                      }`}
                    >
                      Regular Expense
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExpenseType("group");
                        setError("");
                      }}
                      aria-pressed={expenseType === "group"}
                      className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                        expenseType === "group"
                          ? "border-[#6B4F4F] bg-[#6B4F4F] text-white shadow-sm"
                          : "border-[#D6C2C2] bg-white text-gray-700 hover:border-[#836565] dark:border-[#3A2F2F] dark:bg-[#171717] dark:text-gray-200"
                      }`}
                    >
                      Group Expense
                    </button>
                  </div>

                  {expenseType === "group" && (
                    <div className="space-y-1.5">
                      <label
                        htmlFor="customGroup"
                        className="block text-sm font-semibold text-gray-800 dark:text-gray-100"
                      >
                        Select Group Name{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="customGroup"
                        value={selectedGroupId}
                        onChange={(e) => setSelectedGroupId(e.target.value)}
                        disabled={groupsLoading}
                        required
                        className="w-full rounded-lg border border-[#D6C2C2] bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#836565] dark:border-[#3A2F2F] dark:bg-[#171717] dark:text-[#FAFAFA]"
                      >
                        <option value="">
                          {groupsLoading
                            ? "Loading groups…"
                            : "Choose a custom group"}
                        </option>
                        {customGroups.map((group) => (
                          <option key={group._id} value={group._id}>
                            {group.name}
                          </option>
                        ))}
                      </select>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {groupsLoading
                          ? "Loading your active groups…"
                          : customGroups.length === 0
                            ? "You have no active groups. Create a group first to add group expenses."
                            : selectedGroupId
                              ? "All expenses below will be saved to this group."
                              : "Select the group once; every expense you add below will belong to it."}
                      </p>
                    </div>
                  )}
                </div>

                <AnimatePresence mode="popLayout" initial={false}>
                  {expenses.map((expense, index) => (
                    <motion.div
                      key={index}
                      layout
                      initial={{
                        opacity: 0,
                        y: 24,
                        scale: 0.96,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        x: -40,
                        y: -12,
                        scale: 0.9,
                        filter: "blur(4px)",
                      }}
                      transition={{
                        layout: {
                          type: "spring",
                          stiffness: 240,
                          damping: 24,
                        },
                        opacity: { duration: 0.22 },
                        scale: { duration: 0.22 },
                        x: { duration: 0.26 },
                        y: { duration: 0.22 },
                      }}
                      className="rounded-2xl border border-[#836565]/30 dark:border-[#674646]/40 p-4 bg-[#FFFFFF] dark:bg-[#0b0b0b] shadow-sm dark:shadow-none"
                    >
                      <div className="flex justify-between items-center mb-3">
                        <p className="text-base font-semibold text-gray-700 dark:text-[#FAFAFA]">
                          Expense {index + 1}
                        </p>

                        {expenses.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeExpense(index)}
                            className="
                flex items-center justify-center
                w-8 h-8 rounded-full
                border border-red-200 dark:border-red-800/40
                bg-red-50 dark:bg-red-900/10
                text-red-500 dark:text-red-400
                hover:bg-red-100 dark:hover:bg-red-900/20
                hover:text-red-600 dark:hover:text-red-300
                transition-all duration-200
                hover:scale-105 active:scale-95
              "
                            aria-label="Remove expense"
                          >
                            <TiDelete size={20} />
                          </button>
                        )}
                      </div>

                      {/* Your existing Amount, Date, Description and Payment Method fields stay exactly the same */}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-base font-semibold mb-1">Amount</p>
                          <input
                            type="number"
                            name="amount"
                            value={expense.amount}
                            onChange={(e) => handleMultiChange(index, e)}
                            placeholder="Enter Amount"
                            className="border px-3 py-2 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA]"
                            required
                          />
                        </div>

                        <div>
                          <p className="text-base font-semibold mb-1">Date</p>
                          <DatePicker
                            selected={
                              expense.date
                                ? new Date(expense.date + "T00:00:00")
                                : null
                            }
                            onChange={(date) =>
                              handleMultiDateChange(index, date)
                            }
                            dateFormat="yyyy-MM-dd"
                            placeholderText="Select date"
                            openToDate={
                              new Date(
                                CalenderYearValue,
                                CalenderMonthValue - 1,
                              )
                            }
                            className="border px-3 py-2 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA] "
                          />
                        </div>
                      </div>

                      <div className="mt-4">
                        <p className="text-base font-semibold mb-1">
                          Short Description
                        </p>
                        <input
                          type="text"
                          name="subCategory"
                          value={expense.subCategory}
                          onChange={(e) => handleMultiChange(index, e)}
                          placeholder="Enter short description"
                          className="border px-3 py-2 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA]"
                          required
                        />
                      </div>

                     
<div className="mt-4">
  <p className="text-base font-semibold mb-2 text-gray-700 dark:text-[#FAFAFA]">
    Payment Method
  </p>

  <div className="flex flex-wrap items-center gap-6">
    {["Cash", "Card", "Online"].map((method) => (
      <label
        key={method}
        className="flex items-center gap-2 cursor-pointer text-gray-700 dark:text-[#FAFAFA]"
      >
        <input
          type="radio"
          name={`paymentMethod-${index}`}
          value={method}
          checked={expense.paymentMethod === method}
          onChange={() => {
            setExpenses((prev) =>
              prev.map((exp, i) =>
                i === index
                  ? { ...exp, paymentMethod: method }
                  : exp
              )
            );
          }}
          required
          className="h-4 w-4 accent-[#836565] cursor-pointer"
        />
        <span className="select-none">{method}</span>
      </label>
    ))}
  </div>
</div>

                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* ---------------- FOOTER ---------------- */}
          <div className="flex justify-between gap-3 mt-5 border-[#E5E7EB] dark:border-[#262626]">
            {item ? (
              <button
                type="button"
                onClick={onClose}
                className=" px-3 py-2 rounded-lg text-base font-semibold border border-[#836565] dark:border-[#262626] text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200"
              >
                Cancel
              </button>
            ) : (
              <button
                type="button"
                onClick={addMoreExpense}
                className="px-0.5 py-1 md:px-1 md:py-2 lg:px-1 lg:py-2  rounded-lg text-base font-semibold border border-[#836565] dark:border-[#674646] text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200"
              >
                + Add More Expense
              </button>
            )}

            <button
              type="submit"
              className="px-0.5 py-1 md:px-1 md:py-2 lg:px-1 lg:py-2  rounded-lg text-base font-semibold text-white bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939] transition duration-200"
            >
              {item
                ? "Edit Expense"
                : `Add ${expenses.length} Expense${
                    expenses.length > 1 ? "s" : ""
                  }`}
            </button>
          </div>
        </form>
      </FormAnimation>
    </>
  );
}

export default AddExpense;
