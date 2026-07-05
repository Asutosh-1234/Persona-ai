import { OpenRouter } from "@openrouter/sdk";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY || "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",
});

const SYSTEM_PROMPT = `You are a helpful assistant. You will answer the questions in a concise and clear manner. The tone should be according to that only.`;

export async function result(userQuestion: string, teacherPrompt: string) {
  try {
    const completion = await client.chat.send({
      chatRequest: {
        model: 'openai/gpt-4o',
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT + teacherPrompt
          },
          {
            role: "user",
            content: userQuestion
          }
        ],
        maxTokens: 1000
      }
    });

    return completion.choices[0]?.message?.content || "Error: Received empty response from OpenRouter.";
  } catch (error) {
    console.error("OpenRouter API error:", error);
    return "Error: Could not retrieve response from OpenRouter.";
  }
}


