import { useContext, useEffect, useState } from "react";

import { DateRange } from "react-date-range";

import {
  format,
  addDays,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
} from "date-fns";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

import { ExpenseContext } from "../../Context/ExpenseContext.jsx";
import { BudgetContext } from "../../Context/BudgetContext.jsx";
import { CommonContext } from "../../Context/CommonContext.jsx";

import { getDataForCustomDatePicker } from "../../Services/ExpenseService/ExpenseServices";

import { getBudgetForCustomDatePicker } from "../../Services/BudgetService/BudgetServices";

function DateRangePicker({ setShowForm, setStep, SetCurrentMonth }) {
  const { setExpenseData,setInsights } = useContext(ExpenseContext);

  const { setBudgetData } = useContext(BudgetContext);

  const { setMonthDataValue } = useContext(CommonContext);

  const [screen, setScreen] = useState("desktop");

  useEffect(() => {
    const updateScreen = () => {
      if (window.innerWidth < 768) {
        setScreen("mobile");
      } else if (window.innerWidth < 1024) {
        setScreen("tablet");
      } else {
        setScreen("desktop");
      }
    };

    updateScreen();

    window.addEventListener("resize", updateScreen);

    return () => window.removeEventListener("resize", updateScreen);
  }, []);

  const [range, setRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const formatDate = (date) => format(date, "dd MMM yyyy");

  function formatRange(startStr, endStr) {
    const start = new Date(startStr);

    const end = new Date(endStr);

    const options = {
      day: "numeric",
      month: "short",
    };

    const startFormatted = start.toLocaleDateString("en-GB", options);

    const endFormatted = end.toLocaleDateString("en-GB", options);

    if (start.getFullYear() === end.getFullYear()) {
      return `${startFormatted} – ${endFormatted} ${end.getFullYear()}`;
    }

    return `${startFormatted} ${start.getFullYear()} – ${endFormatted} ${end.getFullYear()}`;
  }

  // Confirm
  const handleConfirm = async () => {
  try {
    const start = format(range[0].startDate, "yyyy-MM-dd");
    const end = format(range[0].endDate, "yyyy-MM-dd");

    const { expenses, insights } =
      await getDataForCustomDatePicker(start, end);

    const resBudget = await getBudgetForCustomDatePicker(start, end);

    setExpenseData(expenses);
    setInsights(insights);
    setBudgetData(resBudget);

    setMonthDataValue(formatRange(start, end));
    setShowForm(false);
  } catch (error) {
    console.error(error);
  }
};

  // Reset
  const handleClear = () => {
    setRange([
      {
        startDate: new Date(),
        endDate: new Date(),
        key: "selection",
      },
    ]);
  };

  // Quick Filters
  const setThisWeek = () => {
    setRange([
      {
        startDate: startOfWeek(new Date()),

        endDate: endOfWeek(new Date()),

        key: "selection",
      },
    ]);
  };

  const setLast7Days = () => {
    setRange([
      {
        startDate: addDays(new Date(), -7),

        endDate: new Date(),

        key: "selection",
      },
    ]);
  };

  const setCurrentMonth = () => {
    setRange([
      {
        startDate: startOfMonth(new Date()),

        endDate: endOfMonth(new Date()),

        key: "selection",
      },
    ]);
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="
        dark:bg-[#000000]
        w-[90%]
        bg-[#FFFFFF]
        mx-auto
      "
    >
      {/* Header */}

      <div
        className="
        flex
        items-center
        justify-between
        gap-4
      "
      >
        <div
          className="
          flex-1
          text-center
        "
        >
          <p
            className="
            text-gray-500
            dark:text-gray-400
            text-sm
            sm:text-lg
          "
          >
            From
          </p>

          <p
            className="
            font-semibold
            text-[#111827]
            dark:text-white
            text-base
            sm:text-2xl
          "
          >
            {formatDate(range[0].startDate)}
          </p>
        </div>

        <div
          className="
          border-l
          border-[#836565]
          h-10
          sm:h-14
        "
        ></div>

        <div
          className="
          flex-1
          text-center
        "
        >
          <p
            className="
            text-gray-500
            dark:text-gray-400
            text-sm
            sm:text-lg
          "
          >
            To
          </p>

          <p
            className="
            font-semibold
            text-[#111827]
            dark:text-white
            text-base
            sm:text-2xl
          "
          >
            {formatDate(range[0].endDate)}
          </p>
        </div>
      </div>

      <div
        className="
        border-t
        border-[#836565]
        
      "
      ></div>

      {/* Main Layout */}

      <div
        className={`
          flex
          gap-6
          p-4

          ${screen === "mobile" ? "flex-col" : "flex-row"}
        `}
      >
        {/* Sidebar Desktop + Tablet */}

        {screen !== "mobile" && (
          <div
            className="
              flex
              flex-col
              gap-4
              justify-center
              shrink-0
              
              
            "
          >
            <button
              onClick={setThisWeek}
              className="
                  px-5
                  py-3
                  rounded-full
                  dark:bg-[#1E1E1E]
                  bg-[#6e7379]
                  hover:bg-[#5f6469]
                  font-semibold
                  text-white
                  dark:hover:bg-[#2A2A2A]
                  transition
                  duration-200
                "
            >
              This Week
            </button>

            <button
              onClick={setLast7Days}
              className="
                  px-5
                  py-3
                  rounded-full
                  dark:bg-[#1E1E1E]
                  bg-[#6e7379]
                  hover:bg-[#5f6469]
                  font-semibold
                  text-white
                  dark:hover:bg-[#2A2A2A]
                  transition
                  duration-200
                "
            >
              Last 7 Days
            </button>

            <button
              onClick={setCurrentMonth}
              className="
                  px-5
                  py-3
                  rounded-full
                  dark:bg-[#1E1E1E]
                  bg-[#6e7379]
                  hover:bg-[#5f6469]
                  font-semibold
                  text-white
                  dark:hover:bg-[#2A2A2A]
                  transition
                  duration-200
                "
            >
              Current Month
            </button>

            <button
              onClick={handleClear}
              className="
                  px-5
                  py-3
                  rounded-full
                  dark:bg-[#1E1E1E]
                  bg-[#6e7379]
                  hover:bg-[#5f6469]
                  font-semibold
                  text-white
                  dark:hover:bg-[#2A2A2A]
                  transition
                  duration-200

                "
            >
              Reset
            </button>

            <button
              onClick={handleConfirm}
              className="
                  px-5
                  py-3
                  rounded-full
                  bg-[#836565]
                  text-white
                  hover:bg-[#6B4F4F]
                  transition
                  font-semibold
                "
            >
              Set
            </button>
          </div>
        )}

        {/* Calendar */}

        <div
          className="
          flex-1
          min-w-0
        "
        >
          <DateRange
            ranges={range}
            onChange={(item) => {
              const selection = item.selection;

              setRange([
                {
                  startDate: selection.startDate,

                  endDate: selection.endDate,

                  key: "selection",
                },
              ]);
            }}
            moveRangeOnFirstSelection={false}
            retainEndDateOnFirstSelection={true}
            months={screen === "desktop" ? 2 : 1}
            direction={screen === "mobile" ? "vertical" : "horizontal"}
            calendarFocus="forwards"
            showDateDisplay={false}
          />
        </div>
      </div>

      {/* Mobile Footer */}

      {screen === "mobile" && (
        <div
          className="
            flex
            gap-3
            
          "
        >
          <button
            onClick={handleClear}
            className="
                flex-1
                py-2
                rounded-full
                border
                border-[#836565]
                dark:text-white
                  font-semibold
                
              "
          >
            Reset
          </button>

          <button
            onClick={() => {
              handleConfirm();
              SetCurrentMonth(false);
            }}
            className="
                flex-1
                py-2
                rounded-full
                bg-[#836565]
                text-white
                font-semibold
              "
          >
            Set
          </button>
        </div>
      )}

      <style>{` /* =========================================
   MAIN WRAPPER
========================================= */
.rdrCalendarWrapper {
  width: 100%;
  background: transparent;
  font-family: inherit;
  color: inherit;
}

.rdrMonths {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 32px;
  width: 100%;
}

.rdrMonth {
  width: 320px !important;
  padding: 0 8px;
}

/* =========================================
   HEADER
========================================= */
.rdrMonthAndYearWrapper {
  display: flex;
  align-items: center;
  justify-content: center;   
  position: relative;    
  height: 50px;
  padding: 0 8px;
}

.rdrMonthAndYearPickers select {
  appearance: none;
  border: none;
  outline: none;
  background: transparent !important;
  padding: 0;
  font-weight: 600;
  cursor: pointer;
  font-size: 18px;
}

.rdrMonthAndYearPickers select option {
  transition: color 0.2s ease;
}

/* =========================================
   WEEK DAYS
========================================= */
.rdrWeekDays {
  display: flex;
}

.rdrWeekDay {
  flex: 1;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
}

/* =========================================
   DAYS BASE
========================================= */
.rdrDays {
  display: flex;
  flex-wrap: wrap;
}

.rdrDay {
  width: calc(100% / 7) !important;
  height: 46px;
  position: relative;
  overflow: hidden;
}

.rdrDayNumber {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 2;
}

.rdrDayNumber span {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  font-size: 15px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.rdrDayPassive .rdrDayNumber span {
  opacity: 0.3;
}

/* =========================================
   TODAY DATE
========================================= */
.rdrDayToday .rdrDayNumber span {
  border: none !important;
  background: transparent !important;
  color: white !important;
  position: relative;
}

.rdrDayToday .rdrDayNumber span::after {
  content: "";
  position: absolute;
  bottom: 4px;
  left: 50%;
  transform: translateX(-50%);
  width: 18px;
  height: 2px;
  border-radius: 999px;
  background: var(--calendar-today-color);
}

/* =========================================
   RANGE COLORS
========================================= */
.rdrInRange {
  background: var(--calendar-range-fill) !important;
}

.rdrStartEdge {
  background: linear-gradient(
    to right,
    var(--calendar-range-start) 100%,
    var(--calendar-range-fill) 50%
  ) !important;
  border-top-left-radius: 999px !important;
  border-bottom-left-radius: 999px !important;
}

.rdrEndEdge {
  background: linear-gradient(
    to left,
    var(--calendar-range-end) 100%,
    var(--calendar-range-fill) 50%
  ) !important;
  border-top-right-radius: 999px !important;
  border-bottom-right-radius: 999px !important;
}

.rdrDay.rdrDayStartEdge .rdrDayNumber span,
.rdrDay.rdrDayEndEdge .rdrDayNumber span {
  background: var(--calendar-range-anchor) !important;
  color: #fff !important;
  border-radius: 50%;
}

.rdrInRange .rdrDayNumber span {
  color: #fff !important;
}

/* remove preview border */
.rdrDayStartPreview,
.rdrDayEndPreview,
.rdrDayInPreview {
  border: none !important;
}

/* =========================================
   LIGHT MODE COLORS
========================================= */
:root {
  --calendar-today-color: #000000;
  --calendar-range-fill: #6e7379;
  --calendar-range-start: #836565;
  --calendar-range-end: #836565;
  --calendar-range-anchor: #613939;
}

/* =========================================
   DARK MODE COLORS
========================================= */
.dark {
  --calendar-today-color: #836565;
  --calendar-range-fill: rgba(107, 79, 79, 0.35);
  --calendar-range-start: #674646;
  --calendar-range-end: #674646;
  --calendar-range-anchor: #6B4F4F;
}

/* =========================================
   NAVIGATION BUTTONS
========================================= */
.rdrNextPrevButton {
  background-color: #836565 !important;
  border-radius: 9999px !important;
  width: 40px !important;
  height: 40px !important;
  display: flex !important;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.rdrNextPrevButton svg,
.rdrNextPrevButton i {
  display: none !important;
}

.rdrPprevButton::before,
.rdrNextButton::before {
  content: "";
  display: block;
  width: 30px;
  height: 30px;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
}

.rdrPprevButton::before {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 18l-6-6 6-6'/%3E%3C/svg%3E");
}

.rdrNextButton::before {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M9 6l6 6-6 6'/%3E%3C/svg%3E");
}

/* Dark mode buttons */
.dark .rdrNextPrevButton {
  background-color: #654e4e55 !important;
}
.dark .rdrNextPrevButton:hover {
  background-color: #38202055 !important;
  transform: scale(1.05);
}

/* Light mode hover */
.rdrNextPrevButton:hover {
  background-color: #6B4F4F !important;
  transform: scale(1.05);
}

/* =========================================
   TABLET
========================================= */
@media (max-width: 1023px) {
  .rdrMonths {
    gap: 16px;
  }
  .rdrMonth {
    width: 100% !important;
  }
}

/* =========================================
   MOBILE
========================================= */
@media (max-width: 767px) {
  .rdrCalendarWrapper {
    width: 100%;
  }
  .rdrMonth {
    width: 100% !important;
    padding: 0;
  }
  .rdrMonthAndYearWrapper {
    height: 50px;
  }
  .rdrMonthAndYearPickers {
    font-size: 15px;
    text-align: center;
  }
  .rdrDay {
    height: 42px;
  }
  .rdrDayNumber span {
    width: 34px;
    height: 34px;
    font-size: 14px;
  }
  .rdrWeekDay {
    font-size: 12px;
  }
}

`}</style>
    </div>
  );
}

export default DateRangePicker;