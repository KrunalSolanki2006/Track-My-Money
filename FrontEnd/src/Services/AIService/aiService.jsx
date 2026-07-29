// src/services/aiService.js

const API_BASE_URL = "http://localhost:3000/api";

/**
 * Send message to AI Backend
 */
export async function sendMessage(message) {
  try {
    const response = await fetch(`${API_BASE_URL}/ai/chat`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: message.trim(),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        data: {
          action: "ERROR",
          message:
            data?.message ||
            "Failed to communicate with AI.",
          payload: null,
        },
      };
    }

    // Return complete backend response
    return data;
  } catch (error) {
    console.error("AI Service Error:", error);

    return {
      success: false,
      data: {
        action: "ERROR",
        message:
          "Unable to connect to the backend. Please make sure the backend server is running.",
        payload: null,
      },
    };
  }
}

/**
 * Download generated report
 */
export function downloadReport(url) {
  if (!url) return;

  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.click();
}

export default {
  sendMessage,
  downloadReport,
};