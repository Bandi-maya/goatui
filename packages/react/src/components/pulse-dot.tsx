"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface PulseDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Color intent. */
  tone?: "primary" | "success" | "warning";
  /** Optional label next to the dot. */
  label?: string;
  /** Dot size in px. */
  size?: number;
}

const TONE = {
  primary: "hsl(var(--primary))",
  success: "hsl(160 84% 45%)",
  warning: "hsl(38 92% 55%)",
} as const;

/** A status dot with a softly expanding pulse ring. */
const PulseDot = React.forwardRef<HTMLSpanElement, PulseDotProps>(
  ({ tone = "primary", label, size = 10, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const color = TONE[tone];
    return (
      <span
        ref={ref}
        role={label ? "status" : undefined}
        className={cn("inline-flex items-center gap-2 text-sm text-foreground", className)}
        {...props}
      >
        <span className="relative inline-grid place-items-center" aria-hidden={label ? true : undefined}>
          <motion.span
            className="absolute rounded-full"
            style={{ width: size, height: size, background: color }}
            animate={reduce ? {} : { scale: [1, 2.2], opacity: [0.5, 0] }}
            transition={reduce ? undefined : { duration: 1.6, repeat: Infinity, ease: "easeOut" }}
          />
          <span className="relative rounded-full" style={{ width: size, height: size, background: color }} />
        </span>
        {label}
      </span>
    );
  }
);
PulseDot.displayName = "PulseDot";

export { PulseDot };
