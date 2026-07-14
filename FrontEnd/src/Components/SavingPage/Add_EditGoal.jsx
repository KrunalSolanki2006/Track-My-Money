import { useState, useEffect, useContext } from "react";
import { RxCross2 } from "react-icons/rx";
import {
  addGoal,
  updateGoal,
  
} from "../../Services/SavingService/SavingService";
import { GoalContext } from "../../Context/GoalContext";
import FormAnimation from "../FormAnimation";


function Add_EditGoal({goal,setUpdateGoal}) {

  const [error, setError] = useState("");
  const [goaldata, setGoalData] = useState({
    goalName: "",
    description: "",
    targetAmount: "",
  }); 

  const { AllGoalData, setAllGoalData, setShowForm , showForm} = useContext(GoalContext);

   useEffect(() => {
      if (goal) {
        console.log(goal)
        setGoalData({
          goalName: goal.goalName || "",
          description: goal.description || "",
          targetAmount: goal.targetAmount || "",
        });
      } else {
        setGoalData({
           goalName: "",
           description: "",
           targetAmount: "",
           error: "",
        });
      }
    }, [goal]);

    const closeForm = () => setShowForm(false);
        

   const handleChange = (e) => {
    setGoalData({
      ...goaldata,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const amount = Number(goaldata.targetAmount);

    if (amount <= 0) {
      setError("Goal amount must be greater than 0");
      return;
    }

    try {
      let saved;

      if (goal?._id) {
        saved = await updateGoal(goal._id, goaldata);

        setAllGoalData((prev) =>
          prev.map((item) => (item._id === goal._id ? saved : item)),
        );


      } else {
        saved = await addGoal(goaldata);
        
        setAllGoalData((prev) => [...prev, saved]);

      }

      setShowForm(false);
      


    } catch (err) {
      setError("Something went wrong");
    }
  };




  return (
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

            <div className="m-2">
              <p className="text-base min-[900px]:text-lg font-semibold text-gray-700 dark:text-[#FAFAFA] mb-1">
                Goal Name
              </p>
              <input
                type="text"
                name="goalName"
                placeholder="Eg. Buying Laptop"
                className="border px-3 py-2 mb-4 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base min-[900px]:text-lg bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686 focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
                value={goaldata.goalName}
                onChange={handleChange}
                maxLength={50}
                required
              />
            </div>

            <div className="m-2">
              <p className="text-base min-[900px]:text-lg font-semibold text-gray-700 dark:text-[#FAFAFA] mb-1">
                Description (Optional)
              </p>
              <input
                type="text"
                name="description"
                placeholder="Eg. For Coding"
                className="border px-3 py-2 mb-4 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base min-[900px]:text-lg bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686 focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
                value={goaldata.description}
                onChange={handleChange}
                maxLength={50}
                
              />
            </div>

            <div className="m-2">
              <p className="text-base min-[900px]:text-lg font-semibold text-gray-700 dark:text-[#FAFAFA] mb-1 ">
                Target Amount
              </p>
              <input
                type="number"
                placeholder="Eg. 500000"
                name="targetAmount"
                className="border px-3 py-2 mb-4 w-full rounded-lg border-[#D6C2C2] dark:border-[#3A2F2F] text-gray-700 dark:text-[#FAFAFA] text-base min-[900px]:text-lg  bg-[#FFFFFF] dark:bg-[#171717] focus:outline-none focus:ring-2 focus:ring-[#C9A3A3] dark:focus:ring-[#A78686] 
                          focus:border-[#6B4F4F] dark:focus:border-[#A78686] hover:border-[#6B4F4F] transition duration-200"
                value={goaldata.targetAmount}
                onChange={handleChange}
                required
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
                {goal ? "Update Goal" : "Add Goal"}
              </button>
            </div>
          </form>
          </FormAnimation>
        </>
  );
}

export default Add_EditGoal;
