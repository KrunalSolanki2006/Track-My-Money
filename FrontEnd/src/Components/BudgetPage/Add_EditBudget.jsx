import { useState, useContext } from "react";
import { RxCross2 } from "react-icons/rx";
import {
  addBudget,
  updateBudget,
} from "../../Services/BudgetService/BudgetServices";
import { BudgetContext } from "../../Context/BudgetContext";
import { CommonContext } from "../../Context/CommonContext";
import FormAnimation from "../FormAnimation";


function Add_EditBudget() {
  const { budgetData, setBudgetData } = useContext(BudgetContext);
  const {  MonthDataValue, CalenderMonthValue, CalenderYearValue} = useContext(CommonContext);


  const [showForm, setShowForm] = useState(false);
  const [inputAmount, setInputAmount] = useState("");
  const [error, setError] = useState("");

  const currentDate = new Date();


  const [month, setMonth] = useState(CalenderMonthValue);
  const [year, setYear] = useState(CalenderYearValue);

  
  function monthYearToISO(monthYear) {
  const [monthName, year] = monthYear.split(" ");
  const monthIndex = new Date(`${monthName} 1, ${year}`).getMonth();
  const date = new Date(Date.UTC(year, monthIndex, 1));
  return date.toISOString();
}

  const years = Array.from({ length: 2100 - 1900 + 1 }, (_, i) => 1900 + i);

  const budgetObj = budgetData?.budgets ?? [];

  const Amount = budgetData?.totalBudget ?? 0;

  const [selectedMonth, setSelectedMonth] = useState(null);

  const openForm = () => {
    setInputAmount(Amount === 0 ? "" : Amount);
    setShowForm(true);
  };

  const closeForm = () => {
    setError("");
    setMonth(currentDate.getMonth() + 1);
    setYear(currentDate.getFullYear());
    setShowForm(false);
  };


  const handleSubmit = async (e) => {
  e.preventDefault();

  const amount = Number(inputAmount);

  if (!amount || amount <= 0) {
    setError("Budget must be greater than 0");
    return;
  }

  const date = new Date(Date.UTC(year, month - 1, 1));



  let saved;

  if (budgetObj.length > 0) {
    saved = await updateBudget(
      budgetObj[0].id,
      amount,
      date
    );
  } else {
    saved = await addBudget(amount, date);
  }

  const formatDate = date.toISOString();


  if (budgetObj.length === 0) {
  setBudgetData({
    totalBudget: saved.amount,
    budgets: [saved]
  });
}


  else if (formatDate === monthYearToISO (MonthDataValue)) {
    
  setBudgetData(prev => ({
    ...prev,
    totalBudget: prev.totalBudget - budgetObj[0].amount + saved.amount,
    budgets: prev.budgets.map((b, idx) =>
      idx === 0 ? { ...b, amount : saved.amount  } : b
    )
  } 


));
  
}


closeForm();
}
  
  

return (
    <>
      <button
        onClick={openForm}
        className="inline-flex items-center justify-center rounded-2xl border border-[#b1b1b1] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#1A1A1A] text-[#111827] dark:text-[#FAFAFA] px-3 py-1.5 md:px-2 md:py-1 sm:px-4 sm:py-2 text-sm  sm:text-lg font-medium shadow-sm transition-all duration-200 hover:bg-[#F8F4F4] dark:hover:bg-[#2B2121] hover:border-[#836565] hover:-translate-y-[2px] active:scale-[0.98]"
      >
        {budgetObj.length > 0 ? "Edit Budget" : "Add Budget"}
      </button>

      {showForm && (
        <>
          <div
            onClick={closeForm}
            className="fixed inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-sm z-50"
          />
            <FormAnimation show={true}>


          <form
            onSubmit={handleSubmit}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#111827] dark:text-[#FAFAFA]  z-100 w-[92%] md:w-[50%]  lg:w-[20%] max-v-md max-h-[90dvh] p-4 min-[500px]:p-6 min-[900px]:p-8 bg-[#FFFFFF] dark:bg-[#000000]   rounded-2xl dark:border-[#674646] border-[#836565] border overflow-auto"
          >
            <div onClick={closeForm} className="absolute top-3 right-3 ">
              <RxCross2 className=" w-7 h-7 rounded-full p-1 text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200" />
            </div>

            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-300 dark:border-red-700 p-2 rounded mb-4 mt-8">
                <p className="text-red-600 dark:text-red-400 text-sm-l">
                  {error}
                </p>
              </div>
            )}

            <p className="mb-4 font-semibold text-center mt-3 dark:text-[#C6C6C6] text-base min-[900px]:text-lg">
              {budgetObj.length > 0
                ? "Edit Your Monthly Budget"
                : "Add Your Monthly Budget"}
            </p>

            <div className="m-2">
              <p className="text-base min-[900px]:text-lg font-semibold text-gray-700 dark:text-[#FAFAFA] mb-1">
                Year
              </p>

              <select
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="border px-3 py-2 mb-4 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base min-[900px]:text-lg  bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
              >
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div className="m-2">
              <p className="text-base min-[900px]:text-lg font-semibold text-gray-700 dark:text-[#FAFAFA] mb-1">
                Month
              </p>

              <select
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className="border px-3 py-2 mb-4 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base min-[900px]:text-lg  bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
              >
                <option value={1}>January</option>
                <option value={2}>February</option>
                <option value={3}>March</option>
                <option value={4}>April</option>
                <option value={5}>May</option>
                <option value={6}>June</option>
                <option value={7}>July</option>
                <option value={8}>August</option>
                <option value={9}>September</option>
                <option value={10}>October</option>
                <option value={11}>November</option>
                <option value={12}>December</option>
              </select>
            </div>

            <div className="m-2">
              <p className="text-base min-[900px]:text-lg font-semibold text-gray-700 dark:text-[#FAFAFA] mb-1 ">
                Amount
              </p>
              <input
                type="number"
                value={inputAmount}
                onChange={(e) => setInputAmount(e.target.value)}
                required
                className="border px-3 py-2 mb-4 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base min-[900px]:text-lg  bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={closeForm}
                className="flex-1 h-11 mt-2 rounded-lg text-base min-[900px]:text-lg font-semibold border border-[#836565] dark:border-[#262626] text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626] transition duration-200"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex-1 h-11 mt-2 rounded-lg text-base min-[900px]:text-lg font-semibold text-white bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] 
                         dark:hover:bg-[#613939] shadow-md hover:shadow-lg transition duration-200"
              >
                {budgetObj.length > 0 ? "Edit Budget" : "Add Budget"}
              </button>
            </div>
          </form>
          </FormAnimation>
        </>
      )}
    </>
  )}
export default Add_EditBudget;
