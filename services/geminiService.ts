
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getBotInsights = async (url: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze the technical security of the following retailer URL for a stock monitoring script: ${url}. 
      Focus on Akamai protection, cookie requirements, and User-Agent detection. 
      Provide 3 actionable insights for a developer trying to scrape this page without being banned.
      Format the response as a JSON array of objects with 'title', 'description', and 'severity' (Low/Medium/High).`,
      config: {
        responseMimeType: "application/json",
      }
    });
    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Gemini API Error:", error);
    return [
      {
        title: "Bot Protection Detection",
        description: "Standard Akamai or Cloudflare headers detected. Use high-quality sessions and rotating agents.",
        severity: "High"
      }
    ];
  }
};
