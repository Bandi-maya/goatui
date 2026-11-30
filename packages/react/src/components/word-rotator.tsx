"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface WordRotatorProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Words swapped vertically on a timer. */
  words: string[];
  /** Milliseconds each word stays. */
  interval?: number;
}

/** Swaps words with a vertical rise, one after another. */
const WordRotator = React.forwardRef<HTMLSpanElement, WordRotatorProps>(
  ({ words, interval = 2400, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [index, setIndex] = React.useState(0);

    React.useEffect(() => {
      if (words.length < 2) return;
      const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
      return () => window.clearInterval(id);
    }, [words.length, interval]);

    const word = words[index % Math.max(words.length, 1)] ?? "";
    return (
      <span
        ref={ref}
        role="status"
        aria-label={word}
        className={cn("relative inline-flex overflow-hidden align-baseline", className)}
        {...props}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={index}
            aria-hidden="true"
            className="inline-block"
            initial={reduce ? false : { y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? undefined : { y: "-100%", opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {word}
          </motion.span>
        </AnimatePresence>
      </span>
    );
  }
);
WordRotator.displayName = "WordRotator";

export { WordRotator };
