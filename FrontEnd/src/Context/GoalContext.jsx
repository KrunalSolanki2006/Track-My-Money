import { createContext, useState, useEffect } from "react";

export const GoalContext = createContext();

const GoalProvider = ({ children, isLoggedIn }) => {
  const [AllGoalData, setAllGoalData] = useState([]);
  const [LoadingGoal, setLoadingGoal] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) return;

    const loadAllGoalData = async () => {
      try {
        setLoadingGoal(true);

        const res = await fetch(
          "http://localhost:3000/api/savingData/AllGoalData",
          { credentials: "include" },
        );
        const data = await res.json();
        setAllGoalData(data);

      } catch (e) {
        console.error("All Goal Data load error", e);
      } finally {
        setLoadingGoal(false);
      }
    };

    loadAllGoalData();
  }, [isLoggedIn]);

  return (
    <GoalContext.Provider
      value={{
       AllGoalData, 
       setAllGoalData,

       LoadingGoal, 
       setLoadingGoal,

       showForm,
       setShowForm
      }}
    >
      {children}
    </GoalContext.Provider>
  );
};

export default GoalProvider;
