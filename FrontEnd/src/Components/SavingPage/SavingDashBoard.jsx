import SideManu from "../SideManu";
import { useEffect, useState, useRef, useContext } from "react";
import { getYearData } from "../../Services/SavingService/SavingService";
import CountUp from "react-countup";
import { MdSavings } from "react-icons/md";
import { IoStatsChartOutline } from "react-icons/io5";
import { CommonContext } from "../../Context/CommonContext";
import Add_EditGoal from "./Add_EditGoal.jsx";
import GoalProgress from "./GoalProgress.jsx";
import { GoalContext } from "../../Context/GoalContext";
import { Menu } from "lucide-react";

const SavingDashBoard = () => {
  const [SavingData, SetSavingData] = useState([]);
  const [loadingData, setloadingData] = useState(true);

  const [UpdatedGoal, setUpdateGoal] = useState(null);

  const {setOpen, open , MonthDataValue } =
    useContext(CommonContext);
  const { showForm } = useContext(GoalContext);

 
  const textRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getYearData();
      SetSavingData(data);
      setloadingData(false);
    };

    fetchData();
  }, []);

  const monthAverageSaving =
    SavingData?.monthWiseSavings?.length > 0
      ? SavingData.totalSaving / SavingData.monthWiseSavings.length
      : 0;

  return (
    <div className="flex h-dvh w-full overflow-hidden dark:bg-[#0B0B0C] bg-[#FFFFFF]">
      <SideManu />

      <div className="bg-[#FFFFFF] sm:border rounded-2xl sm:border-[#b1b1b1] sm:dark:border-[#262626] dark:bg-[#0B0B0C]   shadow-[0_2px_12px_rgba(15,23,42,0.04)] sm:m-3 mt-2 flex-1 flex flex-col p-2 sm:p-4 lg:p-5  overflow-hidden overflow-y-auto ">
        
        <div className="flex  gap-3">
          <button
            className="lg:hidden   rounded-lg text-[#6B7280]"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>

          {open && (
            <div
              className="fixed inset-0 bg-black/40 lg:hidden"
              onClick={() => setOpen(false)}
            />
          )}

          <div className="flex flex-col">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-[#FAFAFA]">
            Saving
          </h1>
           <p
                className="text-sm sm:text-xl tracking-tight font-bold text-[#6B7280]
            dark:text-[#A1A1AA]"
              >
                {`Year : ${MonthDataValue.split(" ")[1]}`}
              </p>
              </div>
        </div>
         
          
        <div className="lg:flex sm:gap-[0%] lg:gap-[3%]">
        <div className="sm:w-[0%] lg:w-[75%]">
        <div className="flex items-center justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2  gap-4   mb-3 mt-5">
            <div className="min-[900px]:h-32 rounded-2xl border   flex flex-col justify-center p-4 bg-[#FFFFFF]  dark:bg-[#151515] border-[#b1b1b1] dark:border-[#262626]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)] ">
              <div className="flex gap-6">
              <MdSavings className="p-2 w-12 h-12 mt-2 rounded-full text-2xl  bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400" />
              <div>
              <p className="lg:text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                Total Saving
              </p>
              {loadingData ? (
                <div className="h-6 w-24 mt-1 rounded bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
              ) : (
                <h1 className="text-2xl font-semibold tracking-tight lg:text-3xl  text-green-600 dark:text-green-400 truncate overflow-hidden whitespace-nowrap">
                  ₹{" "}
                  <CountUp
                    end={SavingData.totalSaving}
                    formattingFn={(value) =>
                       value.toLocaleString("en-IN")
                    }
                    duration={0.8}
                  />
                </h1>
              )}
            </div>
            </div>
            </div>
            <div className="min-[900px]:h-32 rounded-2xl border  flex flex-col justify-center p-4 bg-[#FFFFFF]  dark:bg-[#151515]  dark:border-[#262626] border-[#b1b1b1]  transition-all duration-200 hover:-translate-y-1 dark:hover:border-[#333333] shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
               <div className="flex gap-6">
              <IoStatsChartOutline className="p-2 w-12 h-12 mt-2 rounded-full bg-blue-100 dark:bg-blue-900/30  text-blue-600 dark:text-blue-400 " />
              <div>
              <p className="text-lg text-[#6B7280] dark:text-[#A1A1AA]">
                Avg Monthly Saving
              </p>
              {loadingData ? (
                <div className="h-6 w-24 mt-1 rounded bg-[#FFFFFF]/5 backdrop-blur-sm  dark:bg-[#2A2A2A] animate-pulse "></div>
              ) : (
                <h1
                  ref={textRef}
                  className="w-full overflow-hidden whitespace-nowrap text-2xl font-semibold tracking-tight lg:text-3xl text-blue-600 dark:text-blue-400"
                >
                  ₹{" "}
                  <CountUp
                    end={monthAverageSaving}
                    formattingFn={(value) =>
                       value.toLocaleString("en-IN")
                    }
                    duration={0.8}
                  />
                </h1>
              )}
            </div>
            </div>
            </div>
          </div>
        </div>

        <div className="sm:flex gap-5">
          <div className="flex-1 mb-5 sm::h-[50%]  border border-[#b1b1b1] dark:border-[#262626] dark:bg-[#0B0B0C] rounded-2xl  bg-[#FFFFFF]  ">
            <GoalProgress
              totalSaving={SavingData.totalSaving}
              setUpdateGoal={setUpdateGoal}
            />
          </div>

           </div>
           </div>

           <div className={`sm:w-[40%] xl:w-[25%] rounded-2xl border border-[#b1b1b1] dark:border-[#262626] transition-all duration-200  hover:-translate-y-1 dark:hover:border-[#333333] ${loadingData ? "bg-[#FFFFFF]/5 backdrop-blur-sm dark:bg-[#2A2A2A] animate-pulse" : "bg-[#FFFFFF] dark:bg-[#1A1A1A]"}`}>
            {!loadingData && 
              <>
                <p className="text-xl font-semibold tracking-tight text-center text-[#111827] dark:text-[#FAFAFA] pt-4">
               Monthly Savings {`( ${MonthDataValue.split(" ")[1]} )`}
                 </p>
             

            <div className="text-sm xl:text-lg m-3">
              {SavingData?.monthWiseSavings?.map((item, index) => {
                const [year, month] = item.month.split("-");
                const date = new Date(year, month - 1);
                const monthName = date.toLocaleString("default", {
                  month: "long",
                });

                if (item.saving != 0) {
                  return (
                    <p
                      key={index}
                      className="flex items-center gap-2  tracking-tight font-boldracking-tight text-[#6B7280] dark:text-[#A1A1AA]"
                    >
                      <div>{index + 1}</div>
                      <div className="font-semibold w-25 text-lg  p-2">{monthName}
                      </div>
                      <div className="font-extrabold">:</div>
                      <span
                      className={`font-semibold text-lg ${item.saving >= 0 ? "text-green-600 dark:text-green-400" : "text-[#ff0000] dark:text-[#ff5959]"}`}>
                        ₹{" "}
                        <CountUp
                          end={item.saving}
                          formattingFn={(value) =>
                             value.toLocaleString("en-IN")
                          }
                          duration={0.8}
                        />
                      </span>
                    </p>
                  );
                }
              })}
            </div>
  
        
              </>
            }
            </div>
            </div>
            
          
          
    
      {showForm && (
        <Add_EditGoal goal={UpdatedGoal} setUpdateGoal={setUpdateGoal} />
      )}
    </div>
    </div>
  );
};

export default SavingDashBoard;

/*

 







*/