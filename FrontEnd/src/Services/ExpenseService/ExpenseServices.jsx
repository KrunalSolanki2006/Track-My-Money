const API_BASE = "http://localhost:3000/api";

const mapExpense = (item) => ({
  id: item._id,
  amount: item.amount,
  category: item.category,
  subCategory: item.subCategory,
  date: item.date,
  paymentMethod: item.paymentMethod,
  createdAt : item.createdAt
});

export const getData = async (startYear,startMonth) => {
  try {
    const res = await fetch(`${API_BASE}/expense/${startYear}/${startMonth}`, { credentials: "include" });
    const data = await res.json();
    if (!res.ok) throw data;
    return data.map(mapExpense);
  } catch (error) {
    throw error;
  }
};


export const getDataForCustomDatePicker = async (startDate,endDate) => {
  try {
    const res = await fetch(`${API_BASE}/expense/range/${startDate}/${endDate}`, { credentials: "include" });
    const data = await res.json();
    if (!res.ok) throw data;
    return data.map(mapExpense);
  } catch (error) {
    throw error;
  }
};


export const selctedMonthDataExpenseHandler = async (FormDataMonth) => {
  try {
    const res = await fetch(`${API_BASE}/expense/selectedMonth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(FormDataMonth),
      credentials: "include",
    });

    const data = await res.json();

    if (!res.ok) throw data;

    return  {expenses: data.expenses.map(mapExpense),}

  } catch (error) {
    console.error("API Error:", error);
    return {
      totalExpense: 0,
      expenses: [], 
    };
  }
};

export const addExpenseData = async (expense) => {
  try {
    const res = await fetch(`${API_BASE}/expense`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(expense),
    });

    const data = await res.json();
    if (!res.ok) throw data;

    return mapExpense(data);
  } catch (error) {
    throw error;
  }
};

export const updateExpenseData = async (id, expense) => {
  try {
    const res = await fetch(`${API_BASE}/expense/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(expense),
    });
    const data = await res.json();
    if (!res.ok) throw data;
    return mapExpense(data);
  } catch (error) {
    throw error;
  }
};

export const deleteExpenseData = async (id) => {
  try {
    const res = await fetch(`${API_BASE}/expense/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    const data = await res.json();
    if (!res.ok) throw data;
    return mapExpense(data);
  } catch (error) {
    throw error;
  }
};
