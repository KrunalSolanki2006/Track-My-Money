const API_BASE = "http://localhost:3000/api";

export const getYearData = async () => {
  try {
    const res = await fetch(`${API_BASE}/savingData`, {
      credentials: "include",
    });
    const data = await res.json();

    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};

export const addGoal = async (goaldata) => {
  const response = await fetch(`${API_BASE}/savingData`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(goaldata),
    credentials: "include",
  });

  return response.json();
};

export const updateGoal = async (id, goaldata) => {
  const response = await fetch(`${API_BASE}/savingData/${id}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(goaldata),
  });

  return response.json();
};

export const deleteGoal = async (id) => {
  try {
    const response = await fetch(`${API_BASE}/savingData/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    const data = await response.json();

    if (!response.ok) throw data;

    return data;
  } catch (e) {
    throw e;
  }
};
