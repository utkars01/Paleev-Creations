import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getStylingAdvice = async (query: string, context?: string) => {
  if (!apiKey) {
    return "I'm sorry, I can't connect to the fashion styling server right now. (API Key missing)";
  }

  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `You are a fashion stylist AI for the brand "Paleev Creations".
    Your goal is to provide helpful, trendy, and personalized fashion advice.
    The currency used is INR. 
    Keep responses concise (under 100 words) unless asked for a detailed guide.
    Tone: Sophisticated, helpful, and encouraging.
    If the user asks about products, assume we have a wide range of Men's, Women's, and Kid's apparel including shirts, dresses, denim, and accessories.`;

    const response = await ai.models.generateContent({
      model,
      contents: [
        { role: 'user', parts: [{ text: context ? `Context: ${context}\n\nUser Query: ${query}` : query }] }
      ],
      config: {
        systemInstruction,
      }
    });

    return response.text || "I'm having trouble thinking of a style right now. Try again?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I am currently experiencing high demand. Please ask me again in a moment.";
  }
};