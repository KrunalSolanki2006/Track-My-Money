const API_BASE = "http://localhost:3000/api";

export const getProfileData = async () => {
  try {
    const res = await fetch(`${API_BASE}/profile/MyProfile`, { credentials: "include" });
    const data = await res.json();
    if (!res.ok) throw data;

   
    return data;
  } catch (error) {
    throw error;
  }
};

export const uploadProfileImage = async (file) => {
  try {
    const formData = new FormData();

    formData.append("profileImage", file);

    const response = await fetch(
      `${API_BASE}/profile/upload-profile`,
      {
        method: "POST",

        credentials: "include",

        body: formData,
      }
    );

      const text = await response.text();

    let data;

    try {
      data = JSON.parse(text);
    } catch {
      console.error("Server returned HTML instead of JSON");
      console.error(text);
      throw new Error("Invalid server response");
    }

    if (!response.ok) {
      throw new Error(data.message || "Upload Failed");
    }

    return data;
  } catch (error) {
    console.log("Error while uploading image:", error);
    throw error;
  }
};

export const deleteProfileImage = async () => {
  try {

    const response = await fetch(
      `${API_BASE}/profile/delete-profile-image`,
      {
        method: "DELETE",

        credentials: "include",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    return data;

  } catch (error) {

    console.log("Error deleting image:", error);

    throw error;
  }
};

export const updateProfileName = async (name) => {
  const response = await fetch(
    `${API_BASE}/profile/update-name`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ name }),
    }
  );

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to update name");
  }

  return data;
};

export const deleteAccount = async () => {
  const response = await fetch(`${API_BASE}/profile/delete-account`, {
    method: "DELETE",
    credentials: "include",
  });

  const contentType = response.headers.get("content-type");

  if (!contentType?.includes("application/json")) {
    throw new Error(`Invalid server response: ${response.status}`);
  }

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to delete account");
  }

  return data;
};