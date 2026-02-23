import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "secondary" | "gradient";
}

/**
 * Badge component for tags and labels
 * Used for skills, technologies, etc.
 */
const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default: "bg-gray-800 text-gray-300 border-gray-700",
      primary: "bg-primary-900/30 text-primary-300 border-primary-700",
      secondary: "bg-accent-900/30 text-accent-300 border-accent-700",
      gradient: "bg-gradient-to-r from-primary-900/20 to-accent-900/20 border-primary-700/30 text-primary-300",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium transition-colors",
          variants[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";

export { Badge };
