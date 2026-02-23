import { CHAT_CONFIG } from "./constants";

/**
 * Validation utilities for user input
 * Server-side validation to prevent abuse
 */

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Validate chat message input
 */
export function validateChatMessage(message: string): ValidationResult {
  // Check if message exists
  if (!message || typeof message !== "string") {
    return {
      valid: false,
      error: "Message is required",
    };
  }

  // Trim and check for empty/whitespace only
  const trimmed = message.trim();
  if (!trimmed) {
    return {
      valid: false,
      error: "Message cannot be empty",
    };
  }

  // Check minimum length
  if (trimmed.length < CHAT_CONFIG.minMessageLength) {
    return {
      valid: false,
      error: `Message must be at least ${CHAT_CONFIG.minMessageLength} characters`,
    };
  }

  // Check maximum length
  if (trimmed.length > CHAT_CONFIG.maxMessageLength) {
    return {
      valid: false,
      error: `Message too long. Maximum ${CHAT_CONFIG.maxMessageLength} characters allowed`,
    };
  }

  // Check word count to prevent extremely long single-word spam
  const wordCount = trimmed.split(/\s+/).length;
  if (wordCount > CHAT_CONFIG.maxWordCount) {
    return {
      valid: false,
      error: `Message too long. Maximum ${CHAT_CONFIG.maxWordCount} words allowed`,
    };
  }

  // Check for excessive repetition (spam detection)
  if (hasExcessiveRepetition(trimmed)) {
    return {
      valid: false,
      error: "Message contains excessive repetition",
    };
  }

  // Check for suspicious patterns (URLs, scripts, etc.)
  if (containsSuspiciousPatterns(trimmed)) {
    return {
      valid: false,
      error: "Message contains suspicious content",
    };
  }

  return { valid: true };
}

/**
 * Detect excessive character or word repetition
 */
function hasExcessiveRepetition(text: string): boolean {
  // Check for same character repeated more than 10 times
  const charRepetition = /(.)\1{10,}/;
  if (charRepetition.test(text)) {
    return true;
  }

  // Check for same word repeated more than 5 times consecutively
  const words = text.toLowerCase().split(/\s+/);
  for (let i = 0; i < words.length - 5; i++) {
    const word = words[i];
    if (word.length > 2) {
      let count = 1;
      for (let j = i + 1; j < Math.min(i + 6, words.length); j++) {
        if (words[j] === word) {
          count++;
        }
      }
      if (count >= 5) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Check for suspicious patterns that might indicate abuse
 */
function containsSuspiciousPatterns(text: string): boolean {
  // Check for script tags
  if (/<script[\s\S]*?>[\s\S]*?<\/script>/gi.test(text)) {
    return true;
  }

  // Check for excessive special characters (>50% of message)
  const specialChars = text.match(/[^a-zA-Z0-9\s.,!?'-]/g);
  if (specialChars && specialChars.length > text.length * 0.5) {
    return true;
  }

  // Check for extremely long URLs
  const urlPattern = /https?:\/\/[^\s]{100,}/g;
  if (urlPattern.test(text)) {
    return true;
  }

  return false;
}

/**
 * Validate conversation history
 */
export function validateConversationHistory(
  history: unknown
): ValidationResult {
  if (!Array.isArray(history)) {
    return {
      valid: false,
      error: "Conversation history must be an array",
    };
  }

  if (history.length > CHAT_CONFIG.maxConversationHistory * 2) {
    return {
      valid: false,
      error: "Conversation history too long",
    };
  }

  // Validate each message in history
  for (const msg of history) {
    if (!msg || typeof msg !== "object") {
      return {
        valid: false,
        error: "Invalid message in conversation history",
      };
    }

    const message = msg as Record<string, unknown>;
    
    if (!message.role || typeof message.role !== "string") {
      return {
        valid: false,
        error: "Message role is required",
      };
    }

    if (!["user", "assistant", "system"].includes(message.role as string)) {
      return {
        valid: false,
        error: "Invalid message role",
      };
    }

    if (!message.content || typeof message.content !== "string") {
      return {
        valid: false,
        error: "Message content is required",
      };
    }

    // Validate content length for each message
    if ((message.content as string).length > CHAT_CONFIG.maxMessageLength * 3) {
      return {
        valid: false,
        error: "Message in history too long",
      };
    }
  }

  return { valid: true };
}
