"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ShineSweepTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text carrying the shine. */
  text: string;
  /** Seconds for one sweep. */
  duration?: number;
  /** Sweep continuously; false runs once when the component mounts. */
  loop?: boolean;
}

/** A bright band sweeps across the text using a moving clip, no gradients involved. */
const ShineSweepText = React.forwardRef<HTMLSpanElement, ShineSweepTextProps>(
  ({ text, duration = 2.4, loop = true, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const band = 30; // percent width of the bright band
    return (
      <span ref={ref} aria-label={text} className={cn("relative inline-block", className)} {...props}>
        <span aria-hidden="true" className="text-muted-foreground">
          {text}
        </span>
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 select-none text-foreground"
          initial={reduce ? false : { clipPath: `inset(0 100% 0 -${band}%)` }}
          animate={
            reduce
              ? {}
              : { clipPath: [`inset(0 100% 0 -${band}%)`, `inset(0 -${band}% 0 100%)`] }
          }
          transition={
            reduce
              ? undefined
              : loop
                ? { duration, repeat: Infinity, repeatDelay: duration * 0.6, ease: "easeInOut" }
                : { duration, ease: "easeInOut" }
          }
        >
          {text}
        </motion.span>
      </span>
    );
  }
);
ShineSweepText.displayName = "ShineSweepText";

export { ShineSweepText };
