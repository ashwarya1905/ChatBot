// src/Ai/AskAi.js

const AskAi = async (message) => {
  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      throw new Error("Failed to fetch AI response");
    }

    const data = await response.json();
    return data.reply;
  } catch (error) {
    console.error("AskAi Error:", error);
    throw error;
  }
};

export default AskAi;
