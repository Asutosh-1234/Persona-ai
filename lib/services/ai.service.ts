import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


const SYSTEM_PROMPT = `You are a helpful assistant. You will answer the questions in a concise and clear manner. The tone should be according to that only.`


export async function result(userQuestion: string, teacherPrompt: string) {
  
  const interaction = await ai.models.generateContent({
    model: "gemini-2.5-pro",
    contents:[
      {
        role: "system",
        parts: [
          {
            text: SYSTEM_PROMPT + teacherPrompt
          }
        ]
      },

      {
        role: "user",
        parts: [
          {
            text: userQuestion
          }
        ]
      }
    ]
  });
  return interaction.candidates?.[0]?.content?.parts?.[0]?.text;
}

// const answer = interaction.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
// console.log(answer);
