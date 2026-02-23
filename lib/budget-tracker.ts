import { BudgetInfo, BudgetStatus } from "@/types";
import { BUDGET_CONFIG } from "./constants";
import { calculatePercentage } from "./utils";

interface BudgetEntry {
  used: number;
  resetAt: number;
}

// In-memory store (use database in production)
const budgetStore = new Map<string, BudgetEntry>();

/**
 * Budget tracker to monitor OpenAI API spending
 * Prevents cost overruns with daily/monthly limits
 */
export class BudgetTracker {
  /**
   * Get current budget status
   */
  static getStatus(period: "daily" | "monthly" = "daily"): BudgetInfo {
    const key = this.getBudgetKey(period);
    const limit = period === "daily" 
      ? BUDGET_CONFIG.dailyLimit 
      : BUDGET_CONFIG.monthlyLimit;
    
    const entry = budgetStore.get(key);
    const now = Date.now();

    // No entry or expired
    if (!entry || now >= entry.resetAt) {
      return {
        used: 0,
        limit,
        percentage: 0,
        status: "ok",
      };
    }

    const percentage = calculatePercentage(entry.used, limit);
    const status = this.calculateStatus(percentage, entry.used, limit);

    return {
      used: entry.used,
      limit,
      percentage,
      status,
    };
  }

  /**
   * Track a new API request cost
   */
  static track(cost: number = BUDGET_CONFIG.costPerRequest): BudgetInfo {
    const key = this.getBudgetKey("daily");
    const entry = budgetStore.get(key);
    const now = Date.now();
    const limit = BUDGET_CONFIG.dailyLimit;

    // Create or reset entry
    if (!entry || now >= entry.resetAt) {
      const resetAt = this.getResetTime("daily");
      budgetStore.set(key, {
        used: cost,
        resetAt,
      });

      return {
        used: cost,
        limit,
        percentage: calculatePercentage(cost, limit),
        status: "ok",
      };
    }

    // Update existing entry
    entry.used += cost;
    budgetStore.set(key, entry);

    const percentage = calculatePercentage(entry.used, limit);
    const status = this.calculateStatus(percentage, entry.used, limit);

    return {
      used: entry.used,
      limit,
      percentage,
      status,
    };
  }

  /**
   * Check if budget allows new request
   */
  static canProceed(): boolean {
    const status = this.getStatus("daily");
    return status.status !== "exceeded";
  }

  /**
   * Calculate budget status based on usage
   */
  private static calculateStatus(
    percentage: number,
    used: number,
    limit: number
  ): BudgetStatus {
    if (used >= limit) return "exceeded";
    if (percentage >= BUDGET_CONFIG.warningThreshold * 100) return "warning";
    return "ok";
  }

  /**
   * Get budget key for storage
   */
  private static getBudgetKey(period: "daily" | "monthly"): string {
    const date = new Date();
    if (period === "daily") {
      return `budget:daily:${date.toISOString().split("T")[0]}`;
    }
    return `budget:monthly:${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  }

  /**
   * Get reset time for budget period
   */
  private static getResetTime(period: "daily" | "monthly"): number {
    const now = new Date();
    if (period === "daily") {
      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      return tomorrow.getTime();
    }
    const nextMonth = new Date(now);
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    nextMonth.setDate(1);
    nextMonth.setHours(0, 0, 0, 0);
    return nextMonth.getTime();
  }

  /**
   * Reset budget for testing
   */
  static reset(period?: "daily" | "monthly") {
    if (period) {
      const key = this.getBudgetKey(period);
      budgetStore.delete(key);
    } else {
      budgetStore.clear();
    }
  }
}
