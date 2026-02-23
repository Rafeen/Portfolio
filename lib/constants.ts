/**
 * Application-wide constants
 * Centralized configuration for easy maintenance
 */

export const SITE_CONFIG = {
  name: "Portfolio",
  title: "Software Engineer Portfolio",
  description: "Software engineer portfolio showcasing projects, skills, and experience",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

export const RATE_LIMIT = {
  maxRequests: parseInt(process.env.RATE_LIMIT_PER_DAY || "10"),
  windowMs: 24 * 60 * 60 * 1000, // 24 hours
} as const;

export const BUDGET_CONFIG = {
  dailyLimit: parseFloat(process.env.DAILY_BUDGET_LIMIT || "0.03"),
  monthlyLimit: parseFloat(process.env.MONTHLY_BUDGET_LIMIT || "1.00"),
  warningThreshold: 0.8, // 80%
  costPerRequest: 0.003, // Estimated cost per chat interaction
} as const;

export const CHAT_CONFIG = {
  maxMessageLength: 500,
  minMessageLength: 3,
  maxConversationHistory: 5,
  maxWordCount: 100,
  typingDelay: 20,
  suggestedQuestions: [
    "What are your strongest technical skills?",
    "Tell me about your recent projects",
    "What experience do you have with React?",
    "What kind of roles are you looking for?",
  ],
} as const;

export const ANIMATION_CONFIG = {
  fadeInDuration: 0.5,
  staggerDelay: 0.1,
  hoverScale: 1.02,
  transitionDuration: 0.3,
} as const;

export const NAVIGATION_LINKS = [
  { href: "#about", label: "About" },
  { href: "#strengths", label: "Strengths" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;
