
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const generateBatchIdeas = async (topic: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are an expert Canva content creator. 
               Generate a table-like dataset for a Canva "Bulk Create" project about: ${topic}. 
               The project needs two columns: 'Header' (a short title or category) and 'Content' (the main text). 
               Generate 12 rows of high-quality, engaging content.
               Format the output as a JSON object with a 'rows' array, where each row has 'header' and 'body' keys.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          rows: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                header: { type: Type.STRING },
                body: { type: Type.STRING }
              },
              required: ["header", "body"]
            }
          }
        },
        required: ["rows"]
      }
    },
  });

  try {
    const data = JSON.parse(response.text || "{}");
    return data.rows as { header: string; body: string }[];
  } catch (e) {
    console.error("Error parsing Gemini response", e);
    return [];
  }
};
