import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

const apiKey = process.env.API_KEY || '';

// Initialize client securely
const ai = new GoogleGenAI({ apiKey });

export const generateFormattedArticle = async (inputText: string): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please set process.env.API_KEY.");
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: inputText,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        // Lower temperature for more consistent formatting, but enough for creative titles
        temperature: 0.3, 
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No content generated.");
    }
    
    // Clean up if the model accidentally wraps in markdown blocks despite instructions
    const cleanedText = text.replace(/^```html\s*/i, '').replace(/\s*```$/, '');
    
    return cleanedText;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
