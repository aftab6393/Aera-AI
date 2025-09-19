// Change IP to your local machine's IP shown by Expo (10.209.165.194 in your case)
//export const BACKEND_URL = "http://10.209.165.194:5000";


import { GEMINI_API_KEY } from "@env";
// utils/config.js

import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_API_KEY } from "@env";

// Initialize Gemini client
export const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Function to fetch first-aid instructions
export async function getFirstAidInstructions(query) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(query);
    return result.response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "⚠️ Sorry, I couldn't process that request right now.";
  }
}
