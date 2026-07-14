const API_BASE = "http://localhost:3000/api";

const mapBudget = (item) => ({
  id: item._id,
  amount: item.amount,
  mode: item.mode,
  date: item.date,
});

export const getBudget = async (startYear,startMonth) => {
  try {
    const res = await fetch(`${API_BASE}/budget/${startYear}/${startMonth}`, {
      credentials: "include",
    });
    const data = await res.json();
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};

export const getBudgetForCustomDatePicker = async (startDate,endDate) => {
  try {
    
    const res = await fetch(`${API_BASE}/budget/range/${startDate}/${endDate}`, { credentials: "include" });
    const data = await res.json();

    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};



export const addBudget = async (amount,date) => {
  try {
    const res = await fetch(`${API_BASE}/budget`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ amount: Number(amount), date: date}),
    });
    const data = await res.json();
    if (!res.ok) throw data;
    return mapBudget(data);
  } catch (error) {
    throw error;
  }
};

export const selectedMonthDataBudgetHandler = async (FormDataMonth) => {
  try {
    const res = await fetch(`${API_BASE}/budget/selectedMonth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(FormDataMonth),
      credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) throw data;

    return data;

  } catch (error) {
    throw error;
  }
};

export const updateBudget = async (id, amount, date) => {
  try {

    console.log("Hrloo,",id)
    const res = await fetch(`${API_BASE}/budget/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ amount: Number(amount), date: date }),
    });
    const data = await res.json();
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};
