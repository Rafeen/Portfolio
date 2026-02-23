// Core Types
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string | null;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Skill {
  name: string;
  category: SkillCategory;
  proficiency?: number;
  icon?: string;
}

export type SkillCategory = 
  | "languages" 
  | "frameworks" 
  | "tools" 
  | "soft-skills";

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

// Chat Types
export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp?: number;
}

export interface ChatResponse {
  response: string;
  questionsRemaining: number;
  budgetStatus: BudgetStatus;
}

export type BudgetStatus = "ok" | "warning" | "exceeded";

export interface ChatError {
  error: string;
  code: ErrorCode;
}

export type ErrorCode = 
  | "RATE_LIMIT_EXCEEDED" 
  | "BUDGET_EXCEEDED" 
  | "API_ERROR"
  | "INVALID_REQUEST";

// Rate Limiting
export interface RateLimitInfo {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

export interface BudgetInfo {
  used: number;
  limit: number;
  percentage: number;
  status: BudgetStatus;
}

// Resume/Profile Data
export interface ResumeData {
  name: string;
  title: string;
  bio: string;
  email: string;
  location: string;
  experience: Experience[];
  skills: Skill[];
  projects: Project[];
  education?: Education[];
  certifications?: Certification[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}
