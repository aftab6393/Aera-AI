// import { BACKEND_URL } from "../src/config";

// export async function askBackend(question) {
//   try {
//     const response = await fetch(`${BACKEND_URL}/api/chat`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ prompt: question }),
//     });
//     const data = await response.json();
//     return data.reply; // assuming backend returns { reply: "..." }
//   } catch (error) {
//     console.error("Error fetching from backend:", error);
//     return "⚠️ Unable to connect to backend";
//   }
// }
