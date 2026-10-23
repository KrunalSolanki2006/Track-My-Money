import { useState, useEffect, useContext } from "react";
import { deleteGoal } from "../../Services/SavingService/SavingService";
import { GoalContext } from "../../Context/GoalContext";
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import CountUp from "react-countup";
import CompletedGoalIcon from "../../Images/goal.png";
import RemainingGoalIcon from "../../Images/target.png";
import Images from "../../Image";

function GoalProgress({ totalSaving, setUpdateGoal }) {
  const { AllGoalData, setAllGoalData, setShowForm, LoadingGoal } =
    useContext(GoalContext);

  const [completedGoal, setCompletedGoal] = useState(false);

  const [animated, setAnimated] = useState(false);


  const handleDelete = async (id) => {
    try {
      await deleteGoal(id);

      setAllGoalData((prev) => prev.filter((exp) => exp._id !== id));
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  const openEditForm = (item) => {
    setUpdateGoal(item);
    setShowForm(true);
  };

  const openForm = () => {
    setShowForm(true);
    setUpdateGoal(null);
  };

  const closeForm = () => setShowForm(false);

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

  console.log(LoadingGoal);

  useEffect(() => {
    setAnimated(false);

    const timer = setTimeout(() => {
      setAnimated(true);
    }, 250);

    return () => clearTimeout(timer);
  }, [AllGoalData, completedGoal]);
  return (
    <>
      <div className=" sm:flex justify-between px-2 py-4 gap-3 ">
        <div className="flex justify-between items-center">
          <h1 className="text-lg sm:text-2xl font-semibold ml-3 tracking-tight text-[#111827] dark:text-[#FAFAFA] ">
            My Goals
          </h1>

          <button
            onClick={openForm}
            className="sm:hidden items-center  justify-center rounded-2xl border border-[#b1b1b1] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#1A1A1A] text-[#111827] dark:text-[#FAFAFA] px-4 py-2 text-sm sm:text-base font-medium shadow-sm transition-all duration-200 hover:bg-[#F8F4F4] dark:hover:bg-[#2B2121] hover:border-[#836565] hover:-translate-y-[2px] active:scale-[0.98]"
          >
            Add Goal
          </button>
        </div>

        <div className="rounded-xl  text-[#111827] dark:text-[#FAFAFA] mt-2 sm:mt-0 flex gap-5 justify-center">
          <div className="gap-3 flex dark:bg-[#0B0B0C] bg-[#FFFFFF] border rounded-2xl border-[#b1b1b1] dark:border-[#262626]">
            <button
              className={`px-2 py-1 sm:px-4 sm:py-2 rounded-2xl rounded-r-xl border-[#b1b1b1] dark:border-[#262626] ${
                completedGoal
                  ? "dark:bg-[#0B0B0C]"
                  : "dark:bg-[#151515] bg-[#b1b1b186]"
              }`}
              onClick={() => setCompletedGoal(false)}
            >
              Current Goals
            </button>
            <button
              className={`px-2 py-1 sm:px-4 sm:py-2 rounded-2xl rounded-l-xl sm:border-[#b1b1b1] sm:dark:border-[#262626] ${
                completedGoal
                  ? "dark:bg-[#151515] bg-[#b1b1b186]"
                  : "dark:bg-[#0B0B0C]"
              }`}
              onClick={() => setCompletedGoal(true)}
            >
              Completed Goals
            </button>
          </div>
        </div>

        <button
          onClick={openForm}
          className="hidden sm:block items-center  justify-center rounded-2xl border border-[#b1b1b1] dark:border-[#3A2F2F] bg-[#FFFFFF] dark:bg-[#1A1A1A] text-[#111827] dark:text-[#FAFAFA] px-4 py-2 text-sm sm:text-base font-medium shadow-sm transition-all duration-200 hover:bg-[#F8F4F4] dark:hover:bg-[#2B2121] hover:border-[#836565] hover:-translate-y-[2px] active:scale-[0.98]"
        >
          Add Goal
        </button>
      </div>

      {LoadingGoal ? (
        <>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 m-2 overflow-y-auto max-h-[400px] pr-2 items-stretch">
            <div className=" mt-1 h-32 bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse rounded-2xl lg:m-2"></div>
            <div className=" mt-1 h-32 bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse rounded-2xl lg:m-2"></div>
            <div className=" mt-1 h-32 bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse rounded-2xl lg:m-2"></div>
            <div className=" mt-1 h-32 bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse rounded-2xl lg:m-2"></div>
          </div>
        </>
      ) : (
        (() => {
          const filteredGoals = completedGoal
            ? AllGoalData.filter(
                (item) => Math.max(0, item.targetAmount - totalSaving) === 0,
              )
            : AllGoalData.filter(
                (item) => Math.max(0, item.targetAmount - totalSaving) > 0,
              );


          return (
            <div>
              {filteredGoals.length === 0 ? (
                <div className="text-white">
                  {completedGoal ? (
                    <>
                      <div className="flex flex-col items-center justify-center  px-4 text-center">
                        <Images photo={CompletedGoalIcon} />

                        <p className="mt-4 text-xl sm:text-2xl font-semibold text-[#111827] dark:text-[#F5F5F5] m-2">
                          No any goal completed yet
                        </p>
                      </div>
                    </>
                  ) : (
                     <>
                      <div className="flex flex-col items-center justify-center m-4 px-4 text-center">
                        <Images photo={RemainingGoalIcon} />

                        <p className="mt-4 text-xl sm:text-2xl font-semibold text-[#111827] dark:text-[#F5F5F5]">
                          No Remaining Goal yet
                        </p>

                        <p className="mt-2 text-sm sm:text-base lg:text-lg text-[#6B7280] dark:text-[#A3A3A3] max-w-md">
                          Start tracking your future goals by adding your goal
                        </p>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                filteredGoals.map((item, index) => {
                  const remaining = Math.max(
                    0,
                    item.targetAmount - totalSaving,
                  );
                  const percentage = Math.min(
                    100,
                    (totalSaving / item.targetAmount) * 100,
                  );

                  const barColor = darkMode
                    ? DarkModeColors[index % DarkModeColors.length]
                    : LightModeColors[index % LightModeColors.length];

                  return (
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 m-2 overflow-y-auto max-h-[400px] pr-2">
                    <div
                      key={item._id}
                      className="p-2 rounded-2xl border border-[#b1b1b1] bg-[#FFFFFF] 
                       dark:bg-[#1A1A1A] dark:border-[#262626] 
                       transition-all duration-200 hover:-translate-y-1 
                       dark:hover:border-[#333333]"
                    >
                      <div className="sm:py-3">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <h3 className="text-[18px] sm:text-[22px] font-semibold text-[#111827] dark:text-white tracking-tight">
                              {item.goalName}
                            </h3>
                            <p className="text-[10px] sm:text-[18px] mt-1 text-[#52525B] dark:text-[#A1A1AA]">
                              {item.description && `[ ${item.description} ]`}
                            </p>
                          </div>

                          <div className="flex gap-3">
                            <button
                              className="w-8 sm:w-10 sm:h-8 rounded-lg flex items-center justify-center bg-[#8365651A] hover:bg-[#83656533] dark:bg-[#83656533] dark:hover:bg-[#83656555] text-[#836565] dark:text-[#A78686] transition duration-200"
                              onClick={() => openEditForm(item)}
                            >
                              <FaRegEdit className="w-4 h-4 sm:w-5 sm:h-5" />
                            </button>

                            <button
                              className="w-8 sm:w-10 sm:h-8 rounded-lg flex items-center justify-center bg-[#FF6B6B1A] hover:bg-[#FF6B6B33] dark:bg-[#FF6B6B1A] dark:hover:bg-[#FF6B6B33] text-[#FF6B6B] transition duration-200"
                              onClick={() => handleDelete(item._id)}
                            >
                              <MdDelete className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="w-full h-2 rounded-full bg-[#EAEAEA] dark:bg-[#27272A] overflow-hidden mb-1">
                        <div
                          key={`${item._id}-${completedGoal}`}
                          className="h-2 rounded-full transition-all duration-700 ease-out"
                          style={{
                            width: animated ? `${percentage}%` : "0%",
                            backgroundColor: barColor,
                          }}
                        />
                      </div>

                      <span className="text-[#52525B] dark:text-[#A1A1AA]">
                        {percentage.toFixed(2)} % Complete
                      </span>

                      <div className="mt-4 font-medium gap-3 sm:flex flex-col justify-center">
                        <div className="flex gap-1">
                          <p className="text-[#111827] dark:text-white">
                            Remaining Amount :
                          </p>
                          <p className="text-blue-600 dark:text-blue-400 font-bold ">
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
                        <div className="flex gap-1">
                          <p className="text-[#111827] dark:text-white">
                            Targeting Amount :
                          </p>
                          <p className="text-red-600 dark:text-red-400 font-bold">
                            ₹{" "}
                            <CountUp
                              end={item.targetAmount}
                              formattingFn={(value) =>
                                value.toLocaleString("en-IN")
                              }
                              duration={0.8}
                            />
                          </p>
                        </div>
                      </div>
                    </div>
                    </div>
                  );
                })
              )}
            </div>
          );
        })()
      )}
    </>
  );
}
export default GoalProgress;
