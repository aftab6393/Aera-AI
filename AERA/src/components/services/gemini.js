// services/gemini.js
import Constants from "expo-constants";
import { GoogleGenerativeAI } from "@google/generative-ai";

const GEMINI_API_KEY = Constants.expoConfig.extra.geminiApiKey;
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export async function askGemini(prompt) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Sorry, I couldn't get an answer.";
  }
}
