"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface SplitLetterRevealProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text; letters rise in one by one when it enters view. */
  text: string;
  /** Stagger between letters in seconds. */
  stagger?: number;
  /** Replay each time it enters view instead of once. */
  replay?: boolean;
}

/** Splits text into letters that stagger-reveal as the line enters view. */
const SplitLetterReveal = React.forwardRef<HTMLSpanElement, SplitLetterRevealProps>(
  ({ text, stagger = 0.03, replay = false, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLSpanElement>(null);
    const inView = useInView(innerRef, { once: !replay, margin: "-10% 0px" });
    const letters = React.useMemo(() => Array.from(text), [text]);
    return (
      <span ref={ref} className={cn("inline-block", className)} {...props}>
        <span ref={innerRef} aria-label={text}>
          {letters.map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="inline-block whitespace-pre"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : reduce ? {} : { opacity: 0, y: 12 }}
              transition={{ duration: 0.35, delay: reduce ? 0 : i * stagger, ease: "easeOut" }}
            >
              {ch}
            </motion.span>
          ))}
        </span>
      </span>
    );
  }
);
SplitLetterReveal.displayName = "SplitLetterReveal";

export { SplitLetterReveal };
