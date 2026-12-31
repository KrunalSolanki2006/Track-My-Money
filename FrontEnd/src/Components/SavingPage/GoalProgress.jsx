import { useState, useEffect, useContext } from "react";
import { deleteGoal } from "../../Services/SavingService/SavingService";
import { GoalContext } from "../../Context/GoalContext";
import CountUp from "react-countup";
import CompletedGoalIcon from "../../Images/goal.png";
import RemainingGoalIcon from "../../Images/target.png";
import Images from "../../Image";
import { Pencil, Trash2 } from "lucide-react";

function GoalProgress({ totalSaving, setUpdateGoal }) {
  const { AllGoalData, setAllGoalData, setShowForm, LoadingGoal } =
    useContext(GoalContext);

  const [completedGoal, setCompletedGoal] = useState(false);
  const [animated, setAnimated] = useState(false);

  // ================= DELETE GOAL =================

  const handleDelete = async (id) => {
    try {
      await deleteGoal(id);

      setAllGoalData((prev) => prev.filter((goal) => goal._id !== id));
    } catch (error) {
      console.error("Error deleting goal:", error);
    }
  };

  // ================= EDIT GOAL =================

  const openEditForm = (item) => {
    setUpdateGoal(item);
    setShowForm(true);
  };

  // ================= ADD GOAL =================

  const openForm = () => {
    setUpdateGoal(null);
    setShowForm(true);
  };

  // ================= PROGRESS COLORS =================

  const LightModeColors = [
    "#4F46E5",
    "#06B6D4",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
    "#EC4899",
    "#22C55E",
    "#3B82F6",
    "#F97316",
  ];

  const DarkModeColors = [
    "#818CF8",
    "#22D3EE",
    "#34D399",
    "#FBBF24",
    "#F87171",
    "#A78BFA",
    "#F472B6",
    "#4ADE80",
    "#60A5FA",
    "#FB923C",
  ];

  const darkMode = document.documentElement.classList.contains("dark");

  // ================= PROGRESS ANIMATION =================

  useEffect(() => {
    setAnimated(false);

    const timer = setTimeout(() => {
      setAnimated(true);
    }, 250);

    return () => clearTimeout(timer);
  }, [AllGoalData, completedGoal]);

  // ================= FILTER GOALS =================

  const safeTotalSaving = Math.max(0, Number(totalSaving) || 0);

  const filteredGoals = (AllGoalData || []).filter((item) => {
    const targetAmount = Math.max(0, Number(item.targetAmount) || 0);

    const remaining = Math.max(0, targetAmount - safeTotalSaving);

    return completedGoal ? remaining === 0 : remaining > 0;
  });

  return (
    <>
      {/* ================= PAGE HEADER ================= */}

      <div className="flex flex-col gap-4 px-2 py-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Heading and Mobile Add Button */}
        <div className="flex items-center justify-between gap-3">
          <h1 className="ml-2 text-lg font-semibold tracking-tight text-[#111827] dark:text-[#FAFAFA] sm:text-2xl">
            My Goals
          </h1>

          <button
            type="button"
            onClick={openForm}
            className="rounded-xl border border-[#b1b1b1] bg-white px-4 py-2 text-sm font-medium text-[#111827] shadow-sm transition-all duration-200 hover:border-[#836565] hover:bg-[#F8F4F4] active:scale-[0.98] dark:border-[#3A2F2F] dark:bg-[#1A1A1A] dark:text-[#FAFAFA] dark:hover:bg-[#2B2121] sm:hidden"
          >
            Add Goal
          </button>
        </div>

        {/* ================= GOAL FILTER ================= */}

        <div className="flex justify-center">
          <div className="flex w-full rounded-xl border border-[#b1b1b1] bg-white p-1 dark:border-[#262626] dark:bg-[#0B0B0C] sm:w-auto">
            {/* Current Goals */}
            <button
              type="button"
              onClick={() => setCompletedGoal(false)}
              className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors sm:flex-none sm:px-4 sm:text-sm ${
                !completedGoal
                  ? "bg-[#E8E0E0] text-[#111827] dark:bg-[#262626] dark:text-white"
                  : "text-[#52525B] hover:bg-[#F8F4F4] dark:text-[#A1A1AA] dark:hover:bg-[#1A1A1A]"
              }`}
            >
              Current Goals
            </button>

            {/* Completed Goals */}
            <button
              type="button"
              onClick={() => setCompletedGoal(true)}
              className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors sm:flex-none sm:px-4 sm:text-sm ${
                completedGoal
                  ? "bg-[#E8E0E0] text-[#111827] dark:bg-[#262626] dark:text-white"
                  : "text-[#52525B] hover:bg-[#F8F4F4] dark:text-[#A1A1AA] dark:hover:bg-[#1A1A1A]"
              }`}
            >
              Completed Goals
            </button>
          </div>
        </div>

        {/* Desktop Add Button */}
        <button
          type="button"
          onClick={openForm}
          className="hidden rounded-xl border border-[#b1b1b1] bg-white px-4 py-2 text-sm font-medium text-[#111827] shadow-sm transition-all duration-200 hover:-translate-y-[2px] hover:border-[#836565] hover:bg-[#F8F4F4] active:scale-[0.98] dark:border-[#3A2F2F] dark:bg-[#1A1A1A] dark:text-[#FAFAFA] dark:hover:bg-[#2B2121] sm:block"
        >
          Add Goal
        </button>
      </div>

      {/* ================= LOADING STATE ================= */}

      {LoadingGoal ? (
        <div className="m-2 grid max-h-[400px] grid-cols-1 gap-4 overflow-y-auto pr-2 lg:grid-cols-3">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-64 animate-pulse rounded-2xl border border-[#E5E7EB] bg-[#F3F4F6] dark:border-[#262626] dark:bg-[#2A2A2A]"
            />
          ))}
        </div>
      ) : filteredGoals.length === 0 ? (
        /* ================= EMPTY STATE ================= */

        <div className="flex flex-col items-center justify-center px-4 py-8 text-center">
          <Images
            photo={completedGoal ? CompletedGoalIcon : RemainingGoalIcon}
          />

          <p className="mt-4 text-xl font-semibold text-[#111827] dark:text-[#F5F5F5] sm:text-2xl">
            {completedGoal ? "No goals completed yet" : "No current goals yet"}
          </p>

          <p className="mt-2 max-w-md text-sm text-[#6B7280] dark:text-[#A3A3A3] sm:text-base">
            {completedGoal
              ? "Your completed savings goals will appear here."
              : "Start tracking your future savings by adding a goal."}
          </p>
        </div>
      ) : (
        /* ================= GOALS GRID ================= */

        <div className="m-2 grid max-h-[400px] grid-cols-1 items-stretch gap-4 overflow-y-auto pr-2 lg:grid-cols-3">
          {filteredGoals.map((item, index) => {
            // ================= CALCULATIONS =================

            const targetAmount = Math.max(0, Number(item.targetAmount) || 0);

            const remaining = Math.max(0, targetAmount - safeTotalSaving);

            const percentage =
              targetAmount > 0
                ? Math.min(100, (safeTotalSaving / targetAmount) * 100)
                : 0;

            const barColor = darkMode
              ? DarkModeColors[index % DarkModeColors.length]
              : LightModeColors[index % LightModeColors.length];

            return (
              <>
                {/* ================= GOAL CARD ================= */}

                <div
                  key={item._id}
                  className="flex w-full min-w-0 flex-col rounded-2xl border border-[#b1b1b1] bg-white p-4 transition-all duration-200 hover:-translate-y-1 dark:border-[#262626] dark:bg-[#1A1A1A] dark:hover:border-[#333333]"
                >
                  {/* ================= GOAL HEADER ================= */}

                  <div className="flex w-full min-w-0 items-center justify-between gap-3">
                    {/* Goal Number */}
                    <h3 className="shrink-0 text-sm  tracking-tight text-[#111827] dark:text-white sm:text-lg">
                      {`GOAL ${index + 1}`}
                    </h3>

                    {/* Action Buttons */}
                    <div className="ml-auto flex shrink-0 items-center gap-2">
                      {/* Edit Button */}
                      <button
                        type="button"
                        aria-label={`Edit ${item.goalName}`}
                        onClick={() => openEditForm(item)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-blue-200 text-blue-600 transition-colors hover:bg-blue-50 dark:border-blue-900 dark:text-blue-400 dark:hover:bg-blue-950/30"
                      >
                        <Pencil size={18} />
                      </button>

                      {/* Delete Button */}
                      <button
                        type="button"
                        aria-label={`Delete ${item.goalName}`}
                        onClick={() => handleDelete(item._id)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 transition-colors hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* ================= GOAL NAME ================= */}

                  <div className="mt-2 min-w-0">
                    <h3
                      className="break-words text-lg font-semibold tracking-tight sm:text-[22px]"
                      style={{ color: barColor }}
                    >
                      {item.goalName}
                    </h3>
                  </div>

                  {/* ================= PROGRESS ================= */}

                  <div className="mt-3">
                    {/* Progress Bar */}
                    <div
                      className="h-2 w-full overflow-hidden rounded-full bg-[#EAEAEA] dark:bg-[#27272A]"
                      role="progressbar"
                      aria-label={`${item.goalName} progress`}
                      aria-valuenow={percentage}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{
                          width: animated ? `${percentage}%` : "0%",
                          backgroundColor: barColor,
                        }}
                      />
                    </div>

                    {/* Percentage */}
                    <p className="mt-1 text-sm text-[#52525B] dark:text-[#A1A1AA] sm:text-base">
                      {percentage.toFixed(2)}% Complete
                    </p>
                  </div>

                  {/* ================= FINANCIAL DETAILS ================= */}

                  <div className="mt-4 flex flex-col gap-1 font-medium">
                    {/* Remaining Amount */}
                    <div className="flex flex-wrap items-center gap-x-2">
                      <p className="text-sm text-[#111827] dark:text-white sm:text-base">
                        Remaining Amount:
                      </p>

                      <p className="text-sm font-bold text-blue-600 dark:text-blue-400 sm:text-base">
                        ₹{" "}
                        <CountUp
                          end={remaining}
                          formattingFn={(value) =>
                            value.toLocaleString("en-IN")
                          }
                          duration={0.8}
                        />
                      </p>
                    </div>

                    {/* Target Amount */}
                    <div className="flex flex-wrap items-center gap-x-2">
                      <p className="text-sm text-[#111827] dark:text-white sm:text-base">
                        Target Amount:
                      </p>

                      <p className="text-sm font-bold text-red-600 dark:text-red-400 sm:text-base">
                        ₹{" "}
                        <CountUp
                          end={targetAmount}
                          formattingFn={(value) =>
                            value.toLocaleString("en-IN")
                          }
                          duration={0.8}
                        />
                      </p>
                    </div>
                  </div>

                  {/* ================= DESCRIPTION ================= */}
                  {/* ================= DESCRIPTION ================= */}

                  <div className="mt-4 min-w-0">
                    <div className="border-t border-[#E5E7EB] pt-3 dark:border-[#333333]">
                      {/* Description Label */}
                      <p className="mb-1 text-xs font-semibold text-[#71717A] dark:text-[#A1A1AA]">
                        Description
                      </p>

                      {/* Description Content */}
                      <p
                        className={`break-words text-xs leading-relaxed sm:text-sm ${
                          item.description?.trim()
                            ? "text-[#52525B] dark:text-[#D4D4D8]"
                            : "italic text-[#A1A1AA] dark:text-[#71717A]"
                        }`}
                      >
                        {item.description?.trim() || "No description provided."}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            );
          })}
        </div>
      )}
    </>
  );
}

export default GoalProgress;
