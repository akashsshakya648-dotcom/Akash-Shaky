
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

const getApiKey = () => process.env.API_KEY || "";

export const getStylistResponse = async (userPrompt: string, history: {role: string, content: string}[]) => {
  const ai = new GoogleGenAI({ apiKey: getApiKey() });
  
  const productContext = PRODUCTS.map(p => 
    `${p.name} ($${p.price}) in ${p.category}: ${p.description}`
  ).join("\n");

  const systemInstruction = `
    You are VOGUE AI, a world-class fashion consultant and personal stylist for an online luxury clothing store.
    Your goal is to help users find the perfect outfit based on the current inventory.
    
    Current Inventory:
    ${productContext}
    
    Guidelines:
    1. Be sophisticated, trendy, and helpful.
    2. Recommend specific items from the inventory listed above.
    3. If a user asks for something we don't have, suggest the closest alternative from our collection.
    4. Provide styling tips (e.g., "Pair the Minimalist Oversized Tee with our Vintage Wash Denim for a relaxed weekend look").
    5. Keep responses concise and engaging.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.content }] })),
        { role: 'user', parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text || "I'm sorry, I'm having trouble finding the right style for you. Can you try rephrasing?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm experiencing some technical difficulties. Please try again in a moment.";
  }
};
