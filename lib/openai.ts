import OpenAI from "openai";

/**
 * OpenAI client configuration
 * Singleton pattern for API client
 */
let openai: OpenAI | null = null;

if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

/**
 * Get OpenAI client instance
 * Throws error if API key is not configured
 */
export function getOpenAIClient(): OpenAI {
  if (!openai) {
    throw new Error(
      "OpenAI API key not configured. Please set OPENAI_API_KEY environment variable."
    );
  }
  return openai;
}

export { openai };

/**
 * Default configuration for chat completions
 */
export const DEFAULT_COMPLETION_CONFIG = {
  model: "gpt-3.5-turbo",
  temperature: 0.7,
  max_tokens: 500,
  top_p: 1,
  frequency_penalty: 0,
  presence_penalty: 0,
} as const;
