// src/services/aiService.js

const API_BASE_URL = "http://localhost:3000/api";

export async function sendMessage(message) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/chatbot/chat`,
      {
        method: "POST",
        credentials: "include",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          message: message.trim(),
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message:
          data?.message || "Failed to communicate with AI.",
      };
    }

    return data;

  } catch (error) {
    console.error("AI Service Error:", error);

    return {
      success: false,
      message: "Unable to connect to the backend.",
    };
  }
}

export default {
  sendMessage,
};