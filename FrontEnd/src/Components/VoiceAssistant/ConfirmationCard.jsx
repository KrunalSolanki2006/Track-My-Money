import { useState, useContext } from "react";
import { ArrowLeft, Check, LoaderCircle } from "lucide-react";
import { motion } from "framer-motion";
import { ExpenseContext } from "../../Context/ExpenseContext";

export default function ConfirmationCard({
  expenseData,
  setAssistantState,
}) {
  const [loading, setLoading] = useState(false);
  const { handleAddExpense } = useContext(ExpenseContext);

  const handleConfirm = async () => {
    try {
      setLoading(true);

      const result = {
        amount: expenseData.amount,
        category: expenseData.category,
        subCategory: expenseData.description,
        paymentMethod: expenseData.paymentMethod,
        date: expenseData.date,
      };

      await handleAddExpense(result);

      setAssistantState("success");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      {/* Header */}

      <div className="text-center">
        <h2 className="text-lg font-semibold text-white">
          Confirm Expense
        </h2>

        <p className="mt-1 text-sm text-neutral-500">
          Review before saving
        </p>
      </div>

      {/* Amount */}

      <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5 text-center">
        <p className="text-sm text-neutral-500">
          Amount
        </p>

        <h1 className="mt-2 text-3xl font-bold text-emerald-500">
          ₹{expenseData.amount}
        </h1>
      </div>

      {/* Details */}

      <div className="rounded-2xl border border-neutral-800 bg-neutral-900 divide-y divide-neutral-800">

        <DetailRow
          label="Category"
          value={expenseData.category}
        />

        <DetailRow
          label="Description"
          value={expenseData.description}
        />

        <DetailRow
          label="Payment"
          value={expenseData.paymentMethod}
        />

        <DetailRow
          label="Date"
          value={expenseData.date}
        />

      </div>

      {/* Buttons */}

      <div className="flex gap-3">

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={loading}
          onClick={() => setAssistantState("listening")}
          className="
            flex-1
            h-11
            rounded-xl
            bg-neutral-800
            hover:bg-neutral-700
            text-white
            flex
            items-center
            justify-center
            gap-2
            transition-colors
            disabled:opacity-50
          "
        >
          <ArrowLeft size={17} />
          Edit
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={loading}
          onClick={handleConfirm}
          className="
            flex-1
            h-11
            rounded-xl
            bg-emerald-500
            hover:bg-emerald-600
            text-white
            font-medium
            flex
            items-center
            justify-center
            gap-2
            transition-colors
            disabled:opacity-50
          "
        >
          {loading ? (
            <>
              <LoaderCircle
                size={17}
                className="animate-spin"
              />
              Saving...
            </>
          ) : (
            <>
              <Check size={17} />
              Save
            </>
          )}
        </motion.button>

      </div>
    </motion.div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <span className="text-sm text-neutral-500">
        {label}
      </span>

      <span className="max-w-[60%] text-right text-sm font-medium text-white break-words">
        {value}
      </span>
    </div>
  );
}