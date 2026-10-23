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


function AddExpense({ id, onClose }) {
  const { handleAddExpense, expenseData } = useContext(ExpenseContext);
  const { isLoggedIn ,CalenderMonthValue, CalenderYearValue} = useContext(CommonContext);

  const [error, setError] = useState("");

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
        });

        setExpensedata(emptyExpense);
      }

      // =================================================
      // ADD MULTIPLE EXPENSES
      // =================================================
      else {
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

        // Option A: use existing single-expense API multiple times
        for (const expense of validExpenses) {
          await handleAddExpense(expense);
        }

        // Reset form after successful add
        setExpenses([emptyExpense]);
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
          <div
            onClick={onClose}
            className="absolute top-3 right-3 cursor-pointer"
          >
            <RxCross2 className="w-7 h-7 rounded-full p-1 text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200" />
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

                <div>
                  <p className="text-base font-semibold mb-1">Payment Method</p>
                  <select
                    name="paymentMethod"
                    value={Expensedata.paymentMethod}
                    onChange={handleChange}
                    className="border px-3 py-2 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA]"
                    required
                  >
                    <option value="">Select Payment Method</option>
                    <option value="Cash">Cash</option>
                    <option value="Card">Card</option>
                    <option value="Online">Online</option>
                  </select>
                </div>
              </div>
            ) : (
              /* ---------------- ADD MODE ---------------- */
              <div className="space-y-5">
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
              onChange={(date) => handleMultiDateChange(index, date)}
              dateFormat="yyyy-MM-dd"
              placeholderText="Select date"
              openToDate={new Date(CalenderYearValue, CalenderMonthValue - 1)}
              className="border px-3 py-2 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA] "
            />
          </div>
        </div>

        <div className="mt-4">
          <p className="text-base font-semibold mb-1">Short Description</p>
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
          <p className="text-base font-semibold mb-1">Payment Method</p>
          <select
            name="paymentMethod"
            value={expense.paymentMethod}
            onChange={(e) => handleMultiChange(index, e)}
            className="border px-3 py-2 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-[#FAFAFA]"
            required
          >
            <option value="">Select Payment Method</option>
            <option value="Cash">Cash</option>
            <option value="Card">Card</option>
            <option value="Online">Online</option>
          </select>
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
