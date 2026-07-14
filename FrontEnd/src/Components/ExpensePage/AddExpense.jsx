import { useState, useContext, useEffect } from "react";
import { RxCross2 } from "react-icons/rx";
import { ExpenseContext } from "../../Context/ExpenseContext";
import { CommonContext } from "../../Context/CommonContext";
import { Categories } from "../Categories";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import FormAnimation from "../FormAnimation";


function AddExpense({ id, onClose }) {
  const { handleAddExpense, expenseData } = useContext(ExpenseContext);

  const { monthData, isLoggedIn, open } = useContext(CommonContext);
  const [error, setError] = useState("");

  const [Expensedata, setExpensedata] = useState({
    amount: "",
    subCategory: "",
    date: "",
    paymentMethod: "",
  });


  const item = expenseData.find((data) => data.id == id);

  useEffect(() => {
    if (item) {
      setExpensedata({
        amount: item.amount,
        category: item.category,
        subCategory: item.subCategory,
        date: item.date?.split("T")[0] || "",
        paymentMethod: item.paymentMethod,
      });
    } else {
      setExpensedata({
        amount: "",
        category: "",
        subCategory: "",
        date: "",
        paymentMethod: "",
      });
    }
  }, [id, item]);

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoggedIn) {
      if (Expensedata.amount <= 0) {
        setError("Amount Must be greater than 0");
        return;
      }

      if (item) {
        await handleAddExpense({ ...Expensedata, id });
      } else {
        await handleAddExpense(Expensedata);
      }
    }

    setExpensedata({
      amount: "",
      category: "",
      subCategory: "",
      date: "",
      paymentMethod: "",
      error: "",
    });
    onClose();
  };

  const [year, month] = monthData ? monthData.split("-") : [];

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
   
  className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#111827] dark:text-[#FAFAFA] z-100 w-[92%] md:w-[50%] lg:w-[20%] p-4 min-[500px]:p-6 min-[900px]:p-8 bg-[#FFFFFF] dark:bg-[#000000] rounded-2xl dark:border-[#674646] border-[#836565] border-2"
>
        <div onClick={onClose} className="absolute top-3 right-3 ">
          <RxCross2 className=" w-7 h-7 rounded-full p-1 text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200" />
        </div>

        <div className="mt-6">
          {!isLoggedIn && (
            <p className="text-[#FF6B6B] dark:text-[#FF8A8A] text-center font-bold mb-5">
              Please sign in to change the month
            </p>
          )}

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-300 dark:border-red-700 p-2 rounded mb-4">
              <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
            </div>
          )}

          <div className="m-2">
            <p className="text-base min-[900px]:text-lg font-semibold text-gray-700 dark:text-[#FAFAFA] mb-1 ">
              Amount
            </p>
            <input
              type="number"
              placeholder="Enter Amount"
              name="amount"
              className="border px-3 py-2 mb-4 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base min-[900px]:text-lg  bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] 
              focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
              value={Expensedata.amount}
              onChange={handleChange}
              required
            />
          </div>


            <p className="text-base min-[900px]:text-lg font-semibold text-gray-700 dark:text-[#FAFAFA] mb-1">
              Short Description
            </p>
            <input
              type="text"
              name="subCategory"
              placeholder="Enter short description"
              className="border px-3 py-2 mb-4 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base min-[900px]:text-lg bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686 focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
              value={Expensedata.subCategory}
              onChange={handleChange}
              maxLength={50}
              required
            />
          </div>

          <div className="m-2">
            <p className="text-base min-[900px]:text-lg font-semibold text-gray-700 dark:text-[#FAFAFA] mb-1">
              Date
            </p>
            <DatePicker
              selected={
                Expensedata.date
                  ? new Date(Expensedata.date + "T00:00:00")
                  : null
              }
              onChange={handleDateChange}
              dateFormat="yyyy-MM-dd"
              placeholderText="Select date"
              className="border px-3 py-2 mb-4 rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base min-[900px]:text-lg bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
            />
          </div>

          <div className="m-2">
            <p className="text-base min-[900px]:text-lg font-semibold text-gray-700 dark:text-[#FAFAFA] mb-1">
              Payment Method
            </p>
            <select
              name="paymentMethod"
              className="border px-3 py-2 mb-4 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base min-[900px]:text-lg bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] 
              focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
              value={Expensedata.paymentMethod}
              onChange={handleChange}
              required
            >
              <option value="">Select Payment Method</option>
              <option value="Cash">Cash</option>
              <option value="Card">Card</option>
              <option value="Online">Online</option>
            </select>
          </div>

          <div className="flex gap-3 justify-center">

            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-3  py-1.5  mt-2 rounded-lg text-lg font-semibold border border-[#836565] dark:border-[#262626] text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200"
            >
              Cancel
            </button>

            <button
              type="submit"
              className=" px-3  py-1.5  mt-2 rounded-lg text-lg font-semibold text-white bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] dark:hover:bg-[#613939]  transition duration-200"
            >
              {item ? "Edit Expense" : "Add Expense"}
            </button>

             
          </div>
        </form>
      </FormAnimation>

    </>
  );
}

export default AddExpense;
