import * as FileSystem from "expo-file-system";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_API_KEY } from "@env";   // <-- load from .env

// Path to JSON file
const fileUri = FileSystem.documentDirectory + "first_aid_responses.json";

// Init Gemini client
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Function to get answer from Gemini
export const getAnswerFromGPT = async (question) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Send question to Gemini
    const result = await model.generateContent(question);

    // Extract text response
    const answer = result.response.text();

    return answer || "⚠️ No response received from Gemini.";
  } catch (error) {
    console.error("Error getting response from Gemini:", error);
    return "⚠️ Sorry, I couldn't get an answer.";
  }
};

// Function to save Q&A into a local JSON file
const saveToJSON = async (question, answer) => {
  const data = { question, answer };

  try {
    const fileExists = await FileSystem.getInfoAsync(fileUri);

    let responses = [];
    if (fileExists.exists) {
      const fileContent = await FileSystem.readAsStringAsync(fileUri);
      responses = JSON.parse(fileContent);
    }

    responses.push(data);

    await FileSystem.writeAsStringAsync(
      fileUri,
      JSON.stringify(responses, null, 2)
    );

    console.log("✅ Data saved to first_aid_responses.json");
  } catch (error) {
    console.error("❌ Error writing to JSON file:", error);
  }
};
