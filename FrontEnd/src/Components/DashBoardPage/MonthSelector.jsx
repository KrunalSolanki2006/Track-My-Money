import { useState, useEffect, useContext } from "react";
import { RxCross2 } from "react-icons/rx";
import { ExpenseContext } from "../../Context/ExpenseContext";
import { BudgetContext } from "../../Context/BudgetContext";
import { CommonContext } from "../../Context/CommonContext";
import { FaCalendarAlt } from "react-icons/fa";
import DateRangePicker from "./DateRangePicker";
import { selctedMonthDataExpenseHandler } from "../../Services/ExpenseService/ExpenseServices";
import { selectedMonthDataBudgetHandler } from "../../Services/BudgetService/BudgetServices";
import FormAnimation from "../FormAnimation";

function Monthselecter() {
  const [showForm, setShowForm] = useState(false);
  const [UserChoice, setUserChoice] = useState();
  const [Step, setStep] = useState(1);
  const [selectedMonths, setSelectedMonths] = useState([]);

  const { setExpenseData,setInsights } = useContext(ExpenseContext);
  const { setBudgetData } = useContext(BudgetContext);
  const { isLoggedIn, setMonthDataValue, SetCurrentMonth, setCalenderMonthValue ,setCalenderYearValue} =
    useContext(CommonContext);

  const YearValue = new Date().getFullYear();
  const [FormDataMonth, setFormDataMonth] = useState({
    Year: YearValue,
    MonthsData: [],
  });

  const openForm = () => setShowForm(true);

  const closeForm = () => {
    setShowForm(false);
    setStep(1);
    setSelectedMonths("");
  };

  const handleChange = (e) => {
    if (isLoggedIn) {
      setFormDataMonth({
        ...FormDataMonth,
        [e.target.name]: e.target.value,
      });
    }
  };

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const monthsFull = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (isLoggedIn) {
    try {
      if (FormDataMonth.MonthsData.length === 1) {
        
        SetCurrentMonth(true);
        setCalenderMonthValue(FormDataMonth.MonthsData[0]);
      } else {
        SetCurrentMonth(false);
      }

      // Expenses + Insights
      const { expenses, insights } =
        await selctedMonthDataExpenseHandler(FormDataMonth);

      const resBudget = await selectedMonthDataBudgetHandler(FormDataMonth);

      let formatted;

      if (FormDataMonth.MonthsData.length === 1) {
        formatted =
          monthsFull[FormDataMonth.MonthsData[0] - 1] +
          " " +
          FormDataMonth.Year;
      } else {
        formatted =
          FormDataMonth.MonthsData
            .map((m) => months[m - 1])
            .join(", ") +
          " " +
          FormDataMonth.Year;
      }

      console.log(FormDataMonth.Year)

      setExpenseData(expenses);
      setInsights(insights);
      setBudgetData(resBudget);
      setMonthDataValue(formatted);
      setCalenderYearValue(FormDataMonth.Year);

    } catch (error) {
      console.error("Month selector error:", error);
    }
  }

  closeForm();
};



  const toggleMonth = (monthIndex) => {
    let updatedMonths;

    if (selectedMonths.includes(monthIndex)) {
      updatedMonths = selectedMonths.filter((m) => m !== monthIndex);
    } else {
      updatedMonths = [...selectedMonths, monthIndex];
    }

    setSelectedMonths(updatedMonths);

    setFormDataMonth({ ...FormDataMonth, MonthsData: updatedMonths });
  };

  return (
    <>
      <button
        className="flex items-center justify-center rounded-2xl border border-[#E5E7EB] dark:border-[#262626] bg-[#FFFFFF] dark:bg-[#1A1A1A] text-[#111827] dark:text-[#FAFAFA] w-10 h-10 sm:w-12 sm:h-12 text-lg sm:text-xl shadow-sm transition-all duration-200 hover:bg-[#F8F4F4] dark:hover:bg-[#2B2121] hover:border-[#836565] hover:-translate-y-[1px] active:scale-[0.96]"
        onClick={openForm}
      >
        <FaCalendarAlt />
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
            onClick={(e) => e.stopPropagation()}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#111827] dark:text-[#FAFAFA]  z-100 w-[92%] md:w-fit
           max-v-md max-h-[90dvh] p-2 min-[500px]:p-6 min-[900px]:p-5 bg-[#FFFFFF] dark:bg-[#000000]   rounded-2xl dark:border-[#674646] border-[#836565] border"
          >
            <div onClick={closeForm} className="absolute top-6 right-6 ">
              <RxCross2
                className=" w-7 h-7 rounded-full p-1 text-[#6B4F4F] dark:text-[#D4D4D4] hover:bg-[#F5EDED] dark:hover:bg-[#262626]
                transition duration-200"
              />
            </div>

            <div className="mt-10 flex flex-col gap-5">
              {!isLoggedIn && (
                <p className="text-[red] text-center font-bold">
                  Please sign in to change the month
                </p>
              )}

              {Step === 1 && (
                <>
                  <div className="flex flex-col gap-5 mt-5 ">
                    <button
                      type="button"
                      className="px-4 py-2
                     rounded-lg text-lg font-semibold text-white bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] 
                          dark:hover:bg-[#613939] shadow-md hover:shadow-lg transition duration-200 "
                      onClick={() => {
                        setUserChoice("Month Filter");
                        setStep(2);
                      }}
                    >
                      Month Filter
                    </button>

                    <button
                      type="button"
                      className="px-4 py-2 rounded-lg text-lg font-semibold text-white bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] 
                          dark:hover:bg-[#613939] shadow-md hover:shadow-lg transition duration-200"
                      onClick={() => {
                        setUserChoice("Custom Date Range");
                        setStep(2);
                      }}
                    >
                      Custom Date Range
                    </button>
                  </div>
                </>
              )}

              {Step === 2 && UserChoice === "Month Filter" && (
                <>
                 <p className="text-base font-semibold">Choose Year</p>
                  <input
                    type="number"
                    name="Year"
                    value={FormDataMonth.Year}
                    onChange={handleChange}
                    disabled={!isLoggedIn}
                    className="border px-3 py-2  w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700

                     dark:text-white 
                      text-lg  bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
                    required
                  />
                  
                  <p className="text-base font-semibold ">Select Months</p>
                  <div className="grid grid-cols-3 gap-2">
                    {months.map((m, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => toggleMonth(i + 1)}
                        className={`p-2 rounded-lg border transition
                        
                        dark:bg-[#0F0F0F] 
                      
                        ${
                          selectedMonths.includes(i + 1)
                            ? "bg-[#6b4141a8] text-white border-[#6B4F4F] dark:bg-[#6b414158] "
                            : "bg-[#FFFFFF] dark:bg-[#171717] text-gray-700 dark:text-white border-[#D6C2C2] dark:border-[#3A2F2F] hover:bg-[#6b4141a8] dark:hover:bg-[#6b414158]"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className=" h-11 rounded-lg text-lg font-semibold text-white bg-[#836565] hover:bg-[#6B4F4F] dark:bg-[#674646] 
                         dark:hover:bg-[#613939] shadow-md hover:shadow-lg transition duration-200"
                  >
                    Set
                  </button>
                </>
              )}
              {Step === 2 && UserChoice === "Custom Date Range" && (
                <>
                  <DateRangePicker
                    setShowForm={setShowForm}
                    setStep={setStep}
                    openForm={openForm}
                    SetCurrentMonth={SetCurrentMonth}
                  ></DateRangePicker>
                </>
              )}
            </div>
          </form>
          </FormAnimation>
        </>
      )}
    </>
  );
}

export default Monthselecter;

/*

 <input
                type="month"
                name="monthChanger"
                value={monthValue}
                onChange={handleChange}
                disabled={!isLoggedIn}
                className="border px-3 py-2 mb-4 w-full rounded-lg
              border-[#D6C2C2] dark:border-[#3A2F2F]
              text-gray-700 dark:text-[#FAFAFA] text-lg  

              bg-[#FFFFFF] dark:bg-[#171717]
              focus:outline-none focus:ring-2 
              focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] 
              focus:border-[#6B4F4F] dark:focus:border-[#A78686]

              hover:border-[#6B4F4F] transition duration-200"
                required
              />

              <button
                type="submit"
                className=" h-11 rounded-lg text-lg font-semibold text-white

bg-[#836565] 
hover:bg-[#6B4F4F]

dark:bg-[#674646] 
dark:hover:bg-[#613939]

shadow-md hover:shadow-lg

transition duration-200"
              >
                Set
              </button>

  const formatMonthYear = (value) => {
    const date = new Date(value + "-01");
    return date.toLocaleString("en-US", {
      month: "long",
      year: "numeric",
    });
  };


  useEffect(() => {
    if (monthData) {
      setMonthValue(monthData);
      return;
    }
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");

    const currentMonth = `${year}-${month}`;

    setMonthValue(currentMonth);
    handleMonthDataChange(currentMonth);
  }, [monthData]);





*/