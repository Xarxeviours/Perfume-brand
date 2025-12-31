
import { GoogleGenAI, Type } from "@google/genai";
import { ScentRecommendation } from "../types";

export const getScentRecommendation = async (
  mood: string,
  occasion: string,
  preferences: string
): Promise<ScentRecommendation> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze these user details and suggest a luxury scent profile:
    Mood: ${mood}
    Occasion: ${occasion}
    Preferences: ${preferences}`,
    config: {
      systemInstruction: "You are a world-class master perfumer for L'Essence Céleste. Create a bespoke scent profile based on user input. Be evocative and poetic, but also technical about fragrance notes.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          profileName: { type: Type.STRING, description: "A creative name for this custom scent." },
          reasoning: { type: Type.STRING, description: "Why this scent fits the user's mood and occasion." },
          suggestedNotes: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of top, heart, and base notes."
          },
          vibe: { type: Type.STRING, description: "The overall atmosphere or feeling of the scent." }
        },
        required: ["profileName", "reasoning", "suggestedNotes", "vibe"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Could not generate recommendation.");
  }
};
