"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface TypingDotsProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Dot size in px. */
  size?: number;
  /** Accessible label. */
  ariaLabel?: string;
}

/** Three dots bouncing in sequence, like a typing indicator. */
const TypingDots = React.forwardRef<HTMLSpanElement, TypingDotsProps>(
  ({ size = 7, ariaLabel = "Typing", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    return (
      <span
        ref={ref}
        role="status"
        aria-label={ariaLabel}
        className={cn("inline-flex items-center gap-1.5", className)}
        {...props}
      >
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="rounded-full bg-muted-foreground"
            style={{ width: size, height: size }}
            animate={reduce ? {} : { y: [0, -size * 0.7, 0], opacity: [0.4, 1, 0.4] }}
            transition={reduce ? undefined : { duration: 1, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
          />
        ))}
      </span>
    );
  }
);
TypingDots.displayName = "TypingDots";

export { TypingDots };
