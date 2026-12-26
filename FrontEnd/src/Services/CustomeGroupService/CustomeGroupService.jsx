const API_BASE = "http://localhost:3000/api";


// 1. Create a custom group
export const createCustomGroup = async (groupData) => {
  try {
    const res = await fetch(`${API_BASE}/custom-groups`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(groupData),
    });

    const data = await res.json();
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};

// 2. Get custom groups by status: active, archived, or all
export const getCustomGroups = async (status = "active") => {
  try {
    const res = await fetch(
      `${API_BASE}/custom-groups?status=${encodeURIComponent(status)}`,
      {
        credentials: "include",
      }
    );

    const data = await res.json();
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};

// 3. Get one custom group with all its expenses
export const getCustomGroupById = async (groupId) => {
  try {
    const res = await fetch(
      `${API_BASE}/custom-groups/${encodeURIComponent(groupId)}`,
      {
        credentials: "include",
      }
    );

    const data = await res.json();
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};

// 4. Update custom group name and description
export const updateCustomGroup = async (groupId, groupData) => {
  try {
    const res = await fetch(
      `${API_BASE}/custom-groups/${encodeURIComponent(groupId)}`,
      {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(groupData),
      }
    );

    const data = await res.json();
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};

// 5. Archive or restore a custom group
export const updateCustomGroupStatus = async (groupId, status) => {
  try {
    if (!["active", "archived"].includes(status)) {
      throw new Error('Status must be "active" or "archived".');
    }

    const res = await fetch(
      `${API_BASE}/custom-groups/${encodeURIComponent(groupId)}/status`,
      {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      }
    );

    const data = await res.json();
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};

// 6. Get Custom Grouping Dashboard summary
export const getCustomGroupSummary = async () => {
  try {
    const res = await fetch(`${API_BASE}/custom-groups/summary`, {
      credentials: "include",
    });

    const data = await res.json();
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};

export const deleteCustomGroup = async (groupId) => {
  const res = await fetch(
    `${API_BASE}/custom-groups/${encodeURIComponent(groupId)}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to delete group.");
  }

  return data;
};

// Update an existing expense.
export const updateExpense = async (expenseId, expenseData) => {
  const res = await fetch(
    `${API_BASE}/expenses/${encodeURIComponent(expenseId)}`,
    {
      method: "PUT",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(expenseData),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update expense.");
  }

  return data;
};

// Delete an existing expense.
export const deleteExpense = async (expenseId) => {
  const res = await fetch(
    `${API_BASE}/expenses/${encodeURIComponent(expenseId)}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to delete expense.");
  }

  return data;
};