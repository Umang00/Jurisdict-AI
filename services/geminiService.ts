import { GoogleGenAI, Type } from "@google/genai";
import { LegalMemo } from '../types';

export const generateLegalMemo = async (query: string): Promise<LegalMemo> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `Write a structured legal research memo for an Ontario lawyer regarding: "${query}". 
    Focus on Ontario statutes and hierarchy. Be strictly factual.`,
    config: {
      systemInstruction: "You are Jurisdict, a legal AI for Ontario lawyers. Your goal is reliability, not creativity. Use a dry, professional, legal tone. Always follow this hierarchy: Statutes > Appellate Decisions > Trial Level. Do not hallucinate cases. Return the result in strictly structured JSON.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          jurisdiction: { type: Type.STRING, description: "The jurisdiction of the law applied (e.g., Ontario, Canada)" },
          summary: { type: Type.STRING, description: "A 1-2 sentence executive summary of the position." },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "Section title (e.g. Statutory Authority, Case Law)" },
                content: { type: Type.STRING, description: "The legal analysis for this section." }
              }
            }
          },
          conclusion: { type: Type.STRING, description: "A final definitive conclusion." }
        }
      }
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error("No response generated");
  }

  return JSON.parse(text) as LegalMemo;
};
