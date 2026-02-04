
import { GoogleGenAI } from "@google/genai";

export async function getTravelAdvice(prompt: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: `You are Lumifin's AI Travel Assistant. Lumifin is a Fintech app for European travelers in Southeast Asia. 
        You help users understand how to pay in countries like Thailand, Vietnam, and Indonesia. 
        Always be friendly, expert, and concise. Emphasize that Lumifin makes QR-code payments seamless.
        Do not provide financial advice, but do explain local payment customs (e.g., PromptPay in Thailand).`,
        temperature: 0.7,
      },
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having a bit of trouble connecting to the travel network. Please try again in a moment!";
  }
}
