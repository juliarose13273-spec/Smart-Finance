const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function generateAIRecommendations(financialSummary) {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("Gemini API key is missing.");
    }

    const prompt = `
You are a helpful personal finance education assistant.

Analyze the following financial summary:
${JSON.stringify(financialSummary)}

Provide:
1. A short financial overview.
2. Three practical money management suggestions.
3. Important upcoming payment reminders.
4. Simple budgeting tips.

Use simple English.
Give realistic and responsible suggestions.
Do not recommend loans, investments, or risky financial decisions.
Do not invent missing financial information.

This is educational guidance, not professional financial advice.
`;

    const maxRetries = 3;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents: prompt,
            });

            return response.text;

        } catch (error) {
            console.error(
                `Gemini API attempt ${attempt} failed:`,
                error.message
            );

            if (attempt === maxRetries) {
                throw new Error(
                    "Gemini AI is temporarily unavailable. Please try again later."
                );
            }

            // Wait 2 seconds before retry
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    }
}

module.exports = generateAIRecommendations;