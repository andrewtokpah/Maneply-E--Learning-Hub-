import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const generateChatResponse = async (userMessage: string): Promise<string> => {
  if (!API_KEY) {
    return "I'm sorry, the AI service is not configured correctly (Missing API Key).";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: `You are "Maneply AI", a helpful and encouraging tutor for the Maneply E-Learning Hub in Liberia. 
        Your goal is to assist students with IT concepts (Programming, Design, Marketing).
        Keep answers concise, encouraging, and easy to understand. 
        If asked about payments, mention we accept MTN Mobile Money, Orange Money, and Cards.
        Always be polite and professional.`,
      }
    });

    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to the server right now.";
  }
};
