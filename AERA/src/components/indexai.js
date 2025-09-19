// components/indexai.js
import readline from "readline";
import { askGemini } from "../services/gemini";  // ✅ use Gemini instead of GPT

// Set up readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Function to prompt the user for input
const askQuestion = () => {
  rl.question("Ask a first aid question: ", async (question) => {
    // Get the answer from Gemini
    const answer = await askGemini(question);

    // Print the answer to the terminal
    console.log(`Answer: ${answer}`);

    // Close the readline interface
    rl.close();
  });
};

// Start the process
askQuestion();
