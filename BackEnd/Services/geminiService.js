import { GoogleGenAI } from "@google/genai";
import { buildExpensePrompt } from "../utils/geminiPrompt.js";


const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const processTranscript = async (transcript) => {
  const prompt = buildExpensePrompt(transcript);

  const response = await ai.models.generateContent({
    model: "gemini-flash-lite-latest",
    contents: prompt,
  });

  let text = response.text.trim();

  text = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  const data = JSON.parse(text);

  if (data.intent === "transaction") {
    if (!data.dateProvided) {
      data.date = new Date().toISOString().split("T")[0];
    }

    if (!data.paymentMethodProvided) {
      data.paymentMethod = "Cash";
    }

    delete data.dateProvided;
    delete data.paymentMethodProvided;
  }

  return data;
};