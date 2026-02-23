import { NextRequest, NextResponse } from "next/server";
import { getOpenAIClient, DEFAULT_COMPLETION_CONFIG } from "@/lib/openai";
import { RateLimiter } from "@/lib/rate-limiter";
import { BudgetTracker } from "@/lib/budget-tracker";
import { generateResumeContext } from "@/data/resume";
import { ChatMessage, ChatResponse, ChatError } from "@/types";
import { getClientIp } from "@/lib/utils";
import { validateChatMessage, validateConversationHistory } from "@/lib/validators";

/**
 * POST /api/chat
 * Handle chat requests with OpenAI RAG
 * Implements rate limiting and budget tracking
 */
export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const clientIp = getClientIp(request.headers);

    // Check rate limit
    const rateLimitInfo = RateLimiter.check(clientIp);
    if (!rateLimitInfo.allowed) {
      const error: ChatError = {
        error: "Rate limit exceeded. Please try again tomorrow.",
        code: "RATE_LIMIT_EXCEEDED",
      };
      return NextResponse.json(error, { status: 429 });
    }

    // Check budget
    if (!BudgetTracker.canProceed()) {
      const error: ChatError = {
        error: "Daily budget exceeded. Please try again tomorrow.",
        code: "BUDGET_EXCEEDED",
      };
      return NextResponse.json(error, { status: 503 });
    }

    // Parse request body
    const body = await request.json();
    const { message, conversationHistory } = body;

    // Validate message with comprehensive checks
    const messageValidation = validateChatMessage(message);
    if (!messageValidation.valid) {
      const error: ChatError = {
        error: messageValidation.error || "Invalid message",
        code: "INVALID_REQUEST",
      };
      return NextResponse.json(error, { status: 400 });
    }

    // Validate conversation history
    if (conversationHistory) {
      const historyValidation = validateConversationHistory(conversationHistory);
      if (!historyValidation.valid) {
        const error: ChatError = {
          error: historyValidation.error || "Invalid conversation history",
          code: "INVALID_REQUEST",
        };
        return NextResponse.json(error, { status: 400 });
      }
    }

    // Prepare messages for OpenAI
    const resumeContext = generateResumeContext();
    const systemMessage: ChatMessage = {
      role: "system",
      content: `You are a helpful AI assistant representing the portfolio owner. 
Answer questions about their background, skills, experience, and projects based on the following information.
Keep responses concise, friendly, and professional. Speak in first person as if you are the person.
If asked about something not in the context, politely redirect to contact information.

CONTEXT:
${resumeContext}`,
    };

    const messages = [
      systemMessage,
      ...(conversationHistory || []).slice(-5),
    ];

    // Get OpenAI client and call API
    const openai = getOpenAIClient();
    const completion = await openai.chat.completions.create({
      ...DEFAULT_COMPLETION_CONFIG,
      messages: messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
    });

    const assistantMessage = completion.choices[0]?.message?.content;
    if (!assistantMessage) {
      throw new Error("No response from OpenAI");
    }

    // Track budget (estimated cost)
    const budgetInfo = BudgetTracker.track();

    // Prepare response
    const response: ChatResponse = {
      response: assistantMessage,
      questionsRemaining: rateLimitInfo.remaining,
      budgetStatus: budgetInfo.status,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Chat API error:", error);

    const errorResponse: ChatError = {
      error:
        error instanceof Error
          ? error.message
          : "An unexpected error occurred",
      code: "API_ERROR",
    };

    return NextResponse.json(errorResponse, { status: 500 });
  }
}

/**
 * GET /api/chat
 * Get rate limit and budget status
 */
export async function GET(request: NextRequest) {
  const clientIp = getClientIp(request.headers);
  const rateLimitInfo = RateLimiter.getInfo(clientIp);
  const budgetInfo = BudgetTracker.getStatus("daily");

  return NextResponse.json({
    rateLimit: rateLimitInfo,
    budget: budgetInfo,
  });
}
