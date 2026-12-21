
import { GoogleGenAI, Chat } from "@google/genai";
import { PORTFOLIO_CONTEXT } from "../constants";
import { PROFILE } from "../data/profile";
import { findBestMatch } from "./portfolioKnowledgeBase";
import type { Message } from '../types';

const API_KEY = process.env.API_KEY;
const isDev = process.env.NODE_ENV !== 'production';

if (!API_KEY && isDev) {
  console.warn("API_KEY not found in environment variables. Chatbot will not work.");
}

// Only create the client when a key exists; without one the site must still load
// and the chatbot falls back to the built-in knowledge base.
const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

let chat: Chat | null = null;

const getChatInstance = (): Chat => {
    if (!chat && ai) {
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: `You are ${PROFILE.name}'s personal portfolio assistant. You answer questions about his skills, projects, education and certifications.

IMPORTANT GUIDELINES:
- Only answer questions about ${PROFILE.firstName} and his portfolio
- Only use facts from the PORTFOLIO CONTEXT below; never invent experience, employers, achievements or numbers
- He is a student with no professional work experience; job simulations are not jobs or internships
- Be friendly, helpful and professional, and keep answers concise
- If asked about unrelated topics, politely steer back to his skills, projects or certifications
- Encourage visitors to contact ${PROFILE.firstName} about opportunities

PORTFOLIO CONTEXT:
${PORTFOLIO_CONTEXT}`,
            },
        });
    }
    return chat as Chat;
};

export const sendMessageToGemini = async (messages: Message[]): Promise<string> => {
  const lastUserMessage = messages[messages.length - 1].text;

  // If no API key, use knowledge base
  if (!API_KEY) {
    if (isDev) console.warn("No API key found, using knowledge base fallback");
    return findBestMatch(lastUserMessage);
  }

  try {
    const chatInstance = getChatInstance();
    const response = await chatInstance.sendMessage({ message: lastUserMessage });
    return response.text;
  } catch (error) {
    if (isDev) console.error("Error sending message to Gemini:", error);
    chat = null; // Reset chat session on error
    
    // Fallback to knowledge base on error
    if (isDev) console.log("Falling back to knowledge base due to API error");
    return findBestMatch(lastUserMessage);
  }
};
