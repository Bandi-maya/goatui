"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface NumberFlipTickerProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Value shown; each changed digit flips. */
  value: number | string;
  /** Left-pad with zeros to this width. */
  pad?: number;
}

/** A split-flap style number; digits flip down when they change. */
const NumberFlipTicker = React.forwardRef<HTMLSpanElement, NumberFlipTickerProps>(
  ({ value, pad = 0, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const text = String(value).padStart(pad, "0");
    return (
      <span
        ref={ref}
        className={cn("inline-flex font-mono tabular-nums", className)}
        aria-label={text}
        {...props}
      >
        {text.split("").map((digit, i) => (
          <span key={i} className="relative inline-block overflow-hidden" aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={digit}
                className="inline-block"
                initial={reduce ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
              >
                {digit}
              </motion.span>
            </AnimatePresence>
          </span>
        ))}
      </span>
    );
  }
);
NumberFlipTicker.displayName = "NumberFlipTicker";

export { NumberFlipTicker };
