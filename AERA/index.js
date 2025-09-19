const axios = require("axios");
require("dotenv").config();

const apiKey = process.env.GEMINI_API_KEY;

const headers = {
  "Content-Type": "application/json",
};

const data = {
  contents: [
    {
      parts: [
        { text: "What is the capital of France?" }
      ]
    }
  ]
};

axios
  .post(
    `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${apiKey}`,
    data,
    { headers }
  )
  .then((response) => {
    const answer =
      response.data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No answer received";
    console.log(answer);
  })
  .catch((error) => {
    console.error(
      error.response?.data || error.message || "Error calling Gemini API"
    );
  });
