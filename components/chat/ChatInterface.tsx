"use client";

import { useState, useRef, useEffect } from "react";
import { ChatMessage, ChatResponse, ChatError } from "@/types";
import { ChatMessage as ChatMessageComponent, TypingIndicator } from "./ChatMessage";
import { Button } from "../ui/Button";
import { CHAT_CONFIG } from "@/lib/constants";
import { Badge } from "../ui/Badge";

interface ChatInterfaceProps {
  messages: ChatMessage[];
  setMessages: (messages: ChatMessage[] | ((prev: ChatMessage[]) => ChatMessage[])) => void;
}

/**
 * Check for excessive character or word repetition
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
 * Main chat interface component
 * Handles API calls and error handling
 * Message state managed by parent for persistence
 */
export function ChatInterface({ messages, setMessages }: ChatInterfaceProps) {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [questionsRemaining, setQuestionsRemaining] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [validationWarning, setValidationWarning] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Calculate metrics
  const charCount = input.length;
  const wordCount = input.trim().split(/\s+/).filter(w => w.length > 0).length;
  const isOverCharLimit = charCount > CHAT_CONFIG.maxMessageLength;
  const isOverWordLimit = wordCount > CHAT_CONFIG.maxWordCount;
  const isUnderMinLength = input.trim().length > 0 && input.trim().length < CHAT_CONFIG.minMessageLength;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Real-time validation feedback
  useEffect(() => {
    if (!input.trim()) {
      setValidationWarning(null);
      return;
    }

    if (isUnderMinLength) {
      setValidationWarning(`Minimum ${CHAT_CONFIG.minMessageLength} characters required`);
    } else if (isOverCharLimit) {
      setValidationWarning(`Character limit exceeded`);
    } else if (isOverWordLimit) {
      setValidationWarning(`Word limit exceeded (max ${CHAT_CONFIG.maxWordCount} words)`);
    } else if (hasExcessiveRepetition(input.trim())) {
      setValidationWarning("Excessive repetition detected");
    } else {
      setValidationWarning(null);
    }
  }, [input, isUnderMinLength, isOverCharLimit, isOverWordLimit]);

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim() || isLoading) return;

    const trimmedInput = input.trim();

    // Client-side validation
    if (trimmedInput.length < CHAT_CONFIG.minMessageLength) {
      setError(`Message too short. Minimum ${CHAT_CONFIG.minMessageLength} characters required.`);
      return;
    }
    
    if (trimmedInput.length > CHAT_CONFIG.maxMessageLength) {
      setError(`Message too long. Maximum ${CHAT_CONFIG.maxMessageLength} characters allowed.`);
      return;
    }

    // Word count validation
    const wordCount = trimmedInput.split(/\s+/).length;
    if (wordCount > CHAT_CONFIG.maxWordCount) {
      setError(`Too many words. Maximum ${CHAT_CONFIG.maxWordCount} words allowed.`);
      return;
    }

    // Check for excessive repetition
    if (hasExcessiveRepetition(trimmedInput)) {
      setError("Message contains excessive repetition. Please rephrase.");
      return;
    }

    const userMessage: ChatMessage = {
      role: "user",
      content: trimmedInput,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setError(null);

    try {
      const conversationHistory = messages
        .slice(-CHAT_CONFIG.maxConversationHistory)
        .concat(userMessage);

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage.content,
          conversationHistory,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorData = data as ChatError;
        throw new Error(errorData.error || "Failed to get response");
      }

      const chatResponse = data as ChatResponse;
      
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: chatResponse.response,
          timestamp: Date.now(),
        },
      ]);

      setQuestionsRemaining(chatResponse.questionsRemaining);

      if (chatResponse.budgetStatus === "warning") {
        setError("Budget warning: Approaching daily limit");
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Something went wrong";
      setError(errorMessage);
      
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Sorry, I encountered an error: ${errorMessage}. Please try again or contact me directly.`,
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const showSuggestions = messages.length === 1;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-white">AI Assistant</h3>
          {questionsRemaining !== null && (
            <Badge variant="default">
              {questionsRemaining} questions left today
            </Badge>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <ChatMessageComponent key={index} message={message} />
        ))}
        
        {isLoading && <TypingIndicator />}
        
        {showSuggestions && !isLoading && (
          <div className="space-y-2 pt-4">
            <p className="text-xs text-gray-400 text-center mb-3">
              Suggested questions:
            </p>
            {CHAT_CONFIG.suggestedQuestions.map((question) => (
              <button
                key={question}
                onClick={() => handleSuggestedQuestion(question)}
                className="w-full text-left p-3 rounded-lg bg-gray-800 hover:bg-gray-700 text-sm text-gray-300 transition-colors border border-gray-700"
              >
                {question}
              </button>
            ))}
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Error Display */}
      {error && (
        <div className="flex-shrink-0 px-4 py-2 bg-red-50 border-t border-red-100">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Validation Warning */}
      {validationWarning && (
        <div className="flex-shrink-0 px-4 py-2 bg-yellow-900/30 border-t border-yellow-800/50">
          <p className="text-sm text-yellow-400">⚠️ {validationWarning}</p>
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex-shrink-0 p-4 border-t border-gray-700"
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question..."
            className={`flex-1 px-4 py-2 bg-gray-800 border text-white rounded-lg focus:outline-none focus:ring-2 focus:border-transparent placeholder-gray-500 transition-colors ${
              validationWarning
                ? "border-yellow-600 focus:ring-yellow-500"
                : "border-gray-700 focus:ring-primary-500"
            }`}
            disabled={isLoading}
            maxLength={CHAT_CONFIG.maxMessageLength}
          />
          <Button
            type="submit"
            disabled={!input.trim() || isLoading || !!validationWarning}
            isLoading={isLoading}
          >
            Send
          </Button>
        </div>
        
        {/* Character and Word Count */}
        <div className="flex justify-between items-center mt-2 text-xs">
          <div className="flex gap-4">
            <span className={charCount > CHAT_CONFIG.maxMessageLength * 0.9 ? "text-yellow-400" : "text-gray-400"}>
              {charCount}/{CHAT_CONFIG.maxMessageLength} chars
            </span>
            <span className={wordCount > CHAT_CONFIG.maxWordCount * 0.9 ? "text-yellow-400" : "text-gray-400"}>
              {wordCount}/{CHAT_CONFIG.maxWordCount} words
            </span>
          </div>
          {input.trim() && !validationWarning && (
            <span className="text-green-400">✓ Ready</span>
          )}
        </div>
      </form>
    </div>
  );
}
