"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface PinEntryDotsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  value?: string;
  length?: number;
  error?: boolean;
  errorLabel?: string;
}

const SHAKE = { x: [0, -10, 10, -7, 7, -3, 0] };

const PinEntryDots = React.forwardRef<HTMLDivElement, PinEntryDotsProps>(
  ({ value = "", length = 4, error = false, errorLabel = "Incorrect PIN, try again", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const filled = Math.min(value.length, length);

    return (
      <div ref={ref} className={cn("flex flex-col items-center gap-2", className)} {...props}>
        <motion.div
          key={error ? "error" : "ok"}
          animate={error && !reduce ? SHAKE : { x: 0 }}
          transition={{ duration: 0.45 }}
          className="flex gap-3"
          role="img"
          aria-label={`${filled} of ${length} PIN digits entered`}
        >
          {Array.from({ length }, (_, i) => (
            <motion.span
              key={i}
              animate={{ scale: i < filled ? 1 : 0.72, opacity: i < filled ? 1 : 0.4 }}
              transition={reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 380, damping: 30 }}
              className={cn(
                "h-3.5 w-3.5 rounded-full",
                i < filled ? (error ? "bg-destructive" : "bg-primary") : "bg-muted-foreground/40"
              )}
            />
          ))}
        </motion.div>
        <span aria-live="polite" className={cn("text-[11px]", error ? "text-destructive" : "text-muted-foreground")}>
          {error ? errorLabel : "Enter your PIN"}
        </span>
      </div>
    );
  }
);
PinEntryDots.displayName = "PinEntryDots";

export { PinEntryDots };
