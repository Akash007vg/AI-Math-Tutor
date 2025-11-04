
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';
import type { Message } from '../types';
import { Sender } from '../types';

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
};

export const generateTutorResponse = async (
    history: Message[],
    newMessage: string,
    imageFile: File | null,
    useProModel: boolean
): Promise<string> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable is not set.");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const modelName = useProModel ? 'gemini-2.5-pro' : 'gemini-2.5-flash';
    
    const config: { systemInstruction: string; thinkingConfig?: { thinkingBudget: number } } = {
      systemInstruction: SYSTEM_INSTRUCTION,
    };

    if (useProModel) {
        config.thinkingConfig = { thinkingBudget: 32768 };
    }

    const chatHistory = history
        .map((msg) => ({
            role: msg.sender === Sender.User ? 'user' : 'model',
            parts: [{ text: msg.text }],
        }));

    // FIX: Corrected the type for userParts to allow for text parts, matching the Gemini API's Part type.
    const userParts: ({ text: string } | { inlineData: { data: string; mimeType: string } })[] = [{ text: newMessage }];

    if (imageFile) {
        const imagePart = await fileToGenerativePart(imageFile);
        userParts.unshift(imagePart);
    }

    try {
        const response = await ai.models.generateContent({
            model: modelName,
            contents: [...chatHistory, { role: 'user', parts: userParts }],
            config: config,
        });

        return response.text;
    } catch (error) {
        console.error("Error generating content:", error);
        return "I'm sorry, I encountered an error. Please try again.";
    }
};
