
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const getSmartHomeAdvice = async (userPrompt: string) => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please check your environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: "You are 'Freshna AI', an expert in indoor air quality, smart home automation, and minimalism. Provide concise, helpful, and friendly advice to users looking to improve their living environment. Keep responses under 100 words.",
      },
    });

    return response.text || "I'm sorry, I couldn't process that request at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Something went wrong while connecting to Freshna AI. Please try again later.";
  }
};
