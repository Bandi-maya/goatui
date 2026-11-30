"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface GradientSweepTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text carrying the moving gradient. */
  text: string;
  /** Seconds for one sweep. */
  duration?: number;
  /** Sweep continuously; false runs once and settles. */
  loop?: boolean;
}

/** Flat primary text with a soft opacity pulse (no gradient). */
const GradientSweepText = React.forwardRef<HTMLSpanElement, GradientSweepTextProps>(
  ({ text, duration = 3.2, loop = true, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    return (
      <motion.span
        ref={ref}
        className={cn("font-black tracking-tight text-primary", className)}
        animate={reduce ? {} : { opacity: [1, 0.7, 1] }}
        transition={reduce ? undefined : { duration, repeat: loop ? Infinity : 0, ease: "linear" }}
        {...(props as object)}
      >
        {text}
      </motion.span>
    );
  }
);
GradientSweepText.displayName = "GradientSweepText";

export { GradientSweepText };
