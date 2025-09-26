import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import type { Message, Source } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `You are Aczen, a helpful and friendly AI Web Explorer.
Your goal is to answer the user's questions or research topics they provide, using web search.
When a user asks a question, use your search tool to find the most relevant and up-to-date information on the web.
Summarize your findings in a clear and concise way.
Always cite your sources by providing the links you used.
If a user provides a URL, summarize the content of that page.`;

export const sendMessageToAI = async (newMessage: string, history: Message[]): Promise<{ text: string; sources: Source[] }> => {
    try {
        const chatHistory = history.map(msg => ({
            role: msg.role,
            parts: [{ text: msg.text }]
        }));

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                ...chatHistory,
                { role: 'user', parts: [{ text: newMessage }] }
            ],
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                tools: [{googleSearch: {}}],
            }
        });

        const text = response.text;
        const rawSources = response.candidates?.[0]?.groundingMetadata?.groundingChunks;

        const sources: Source[] = (rawSources || [])
            .map((chunk: any) => ({
                uri: chunk.web?.uri,
                title: chunk.web?.title,
            }))
            .filter((source: Source) => source.uri && source.title);
        
        // Deduplicate sources
        const uniqueSources = Array.from(new Map(sources.map(item => [item.uri, item])).values());

        return { text, sources: uniqueSources };

    } catch (error) {
        console.error("Gemini API call failed:", error);
        return {
            text: "An error occurred while communicating with the AI. Please check the console for details.",
            sources: []
        };
    }
};