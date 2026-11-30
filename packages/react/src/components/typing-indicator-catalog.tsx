"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface TypingIndicatorPropsCatalog extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
}

const TypingIndicatorCatalog = React.forwardRef<HTMLDivElement, TypingIndicatorPropsCatalog>(
  ({ className, name = "Maya", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        aria-label={`${name} is typing`}
        className={cn("flex items-center gap-2", className)}
        {...props}
      >
        <span className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-border bg-card px-3 py-2.5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-muted-foreground"
              animate={reduceMotion ? { opacity: 0.6 } : { opacity: [0.3, 1, 0.3] }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 1.2, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }
              }
            />
          ))}
        </span>
        <span className="text-xs text-muted-foreground">{name} is typing</span>
      </div>
    );
  }
);
TypingIndicatorCatalog.displayName = "TypingIndicatorCatalog";

export { TypingIndicatorCatalog };
