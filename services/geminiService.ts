
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateSmartItinerary(destination: string, budget: string, duration: string, travelers: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Plan a premium, luxury travel itinerary for ${travelers} travelers going to ${destination} for ${duration} days with a budget category of ${budget}. Focus on comfort, care, and professionalism.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          tripName: { type: Type.STRING },
          summary: { type: Type.STRING },
          dailyItinerary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.NUMBER },
                title: { type: Type.STRING },
                activities: { type: Type.ARRAY, items: { type: Type.STRING } },
                luxuryTouch: { type: Type.STRING }
              }
            }
          },
          estimatedTotalCost: { type: Type.STRING }
        },
        required: ["tripName", "summary", "dailyItinerary"]
      }
    }
  });

  return JSON.parse(response.text);
}
