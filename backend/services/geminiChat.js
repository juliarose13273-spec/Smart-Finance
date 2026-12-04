const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function chatWithAI(question, financialSummary) {
  const prompt = `
You are Smart Finance AI, a friendly personal finance education assistant.

Here is the user's financial information:
${JSON.stringify(financialSummary)}

User's question:
${question}

Instructions:
1. Answer based on the financial information provided.
2. Use simple English.
3. Give clear and practical budgeting guidance.
4. Never invent missing financial information.
5. Do not recommend risky financial decisions.
6. Keep the answer short and helpful.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
  });

  return response.text;
}

module.exports = chatWithAI;