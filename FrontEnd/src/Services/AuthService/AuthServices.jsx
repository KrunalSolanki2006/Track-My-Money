const API_BASE = "http://localhost:3000/api";

export const signUp = async (userData) => {
  try {
    const res = await fetch(`${API_BASE}/account/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(userData),
    });
    const data = await res.json();
   
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};

export const verifyOtp = async (otpData) => {

  console.log("verifyOtp API called");

   try {
    const res = await fetch(`${API_BASE}/account/signup/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(otpData),
    });
    const data = await res.json();
   
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }

}


export const signIn = async (userData) => {
  try {
    const res = await fetch(`${API_BASE}/account/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(userData),
    });
    const data = await res.json();
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};

export const userLogout = async () => {
  try {
    const res = await fetch(`${API_BASE}/account/logout`, {
      method: "POST",
      credentials: "include",
    });
    const data = await res.json();
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};

export const sendOTP = async (email) => {
  try {
    const res = await fetch(`${API_BASE}/account/sendOTP`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({email}),
    });
    const data = await res.json();
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};

export const verifyOTP = async (email,otp) => {
  try {
    const res = await fetch(`${API_BASE}/account/verifyOTP`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({email,otp}),
    });
    const data = await res.json();
    if (!res.ok) throw data;
    return data;
  } catch (error) {
    throw error;
  }
};

export const resetPassword = async (email,otp,password,confirmPassword) => {
  try {
    const res = await fetch(`${API_BASE}/account/resetPassword`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, otp, password, confirmPassword })
    });
    const data = await res.json();
    if (!res.ok) {
  throw data.errors ? data : { errors: [{ msg: data.message || "Error" }] };
}
  } catch (error) {
    throw error;
  }
};


