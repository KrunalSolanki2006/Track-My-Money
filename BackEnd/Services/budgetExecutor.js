export const executeBudgetAction = async (action, userId) => {

  return {
    success: true,
    action: action.type,
    message: "Budget executor is ready.",
    data: action,
  };

};