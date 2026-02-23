import { RateLimitInfo } from "@/types";
import { RATE_LIMIT } from "./constants";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

// In-memory store (use Redis in production for distributed systems)
const rateLimitStore = new Map<string, RateLimitEntry>();

/**
 * Rate limiter implementation using sliding window
 * Prevents abuse and controls API usage per IP
 */
export class RateLimiter {
  private static cleanupInterval: NodeJS.Timeout | null = null;

  /**
   * Check if request is allowed for given identifier
   */
  static check(identifier: string): RateLimitInfo {
    const now = Date.now();
    const entry = rateLimitStore.get(identifier);

    // No existing entry, create new one
    if (!entry) {
      const resetAt = now + RATE_LIMIT.windowMs;
      rateLimitStore.set(identifier, {
        count: 1,
        resetAt,
      });

      return {
        allowed: true,
        remaining: RATE_LIMIT.maxRequests - 1,
        resetAt,
      };
    }

    // Check if window has expired
    if (now >= entry.resetAt) {
      const resetAt = now + RATE_LIMIT.windowMs;
      rateLimitStore.set(identifier, {
        count: 1,
        resetAt,
      });

      return {
        allowed: true,
        remaining: RATE_LIMIT.maxRequests - 1,
        resetAt,
      };
    }

    // Window is still active
    if (entry.count >= RATE_LIMIT.maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        resetAt: entry.resetAt,
      };
    }

    // Increment count
    entry.count++;
    rateLimitStore.set(identifier, entry);

    return {
      allowed: true,
      remaining: RATE_LIMIT.maxRequests - entry.count,
      resetAt: entry.resetAt,
    };
  }

  /**
   * Get current limit info without incrementing
   */
  static getInfo(identifier: string): RateLimitInfo {
    const now = Date.now();
    const entry = rateLimitStore.get(identifier);

    if (!entry || now >= entry.resetAt) {
      return {
        allowed: true,
        remaining: RATE_LIMIT.maxRequests,
        resetAt: now + RATE_LIMIT.windowMs,
      };
    }

    return {
      allowed: entry.count < RATE_LIMIT.maxRequests,
      remaining: Math.max(0, RATE_LIMIT.maxRequests - entry.count),
      resetAt: entry.resetAt,
    };
  }

  /**
   * Cleanup expired entries periodically
   */
  static startCleanup() {
    if (this.cleanupInterval) return;

    this.cleanupInterval = setInterval(() => {
      const now = Date.now();
      for (const [key, entry] of rateLimitStore.entries()) {
        if (now >= entry.resetAt) {
          rateLimitStore.delete(key);
        }
      }
    }, 60 * 60 * 1000); // Cleanup every hour
  }

  /**
   * Stop cleanup interval
   */
  static stopCleanup() {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
      this.cleanupInterval = null;
    }
  }

  /**
   * Reset limits for testing
   */
  static reset(identifier?: string) {
    if (identifier) {
      rateLimitStore.delete(identifier);
    } else {
      rateLimitStore.clear();
    }
  }
}

// Start cleanup on module load
if (typeof window === "undefined") {
  RateLimiter.startCleanup();
}
