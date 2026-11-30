"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface TypewriterWordsProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Words typed and erased in a loop. */
  words: string[];
  /** Milliseconds per typed character. */
  typeSpeed?: number;
  /** Milliseconds per erased character. */
  eraseSpeed?: number;
  /** Pause with the full word before erasing (ms). */
  holdTime?: number;
  /** Caret character; empty hides it. */
  caret?: string;
}

/** Types each word, holds, erases, then moves to the next, with a blinking caret. */
const TypewriterWords = React.forwardRef<HTMLSpanElement, TypewriterWordsProps>(
  ({ words, typeSpeed = 80, eraseSpeed = 40, holdTime = 1400, caret = "|", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [wordIndex, setWordIndex] = React.useState(0);
    const [length, setLength] = React.useState(0);
    const [deleting, setDeleting] = React.useState(false);
    const word = words[wordIndex % Math.max(words.length, 1)] ?? "";

    React.useEffect(() => {
      if (reduce || words.length === 0) return;
      let delay = deleting ? eraseSpeed : typeSpeed;
      if (!deleting && length === word.length) delay = holdTime;
      const id = window.setTimeout(() => {
        if (!deleting && length === word.length) {
          setDeleting(true);
        } else if (deleting && length === 0) {
          setDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        } else {
          setLength((n) => n + (deleting ? -1 : 1));
        }
      }, delay);
      return () => window.clearTimeout(id);
    }, [reduce, words.length, word, length, deleting, typeSpeed, eraseSpeed, holdTime]);

    const shown = reduce ? word : word.slice(0, length);
    return (
      <span ref={ref} role="status" aria-label={word} className={cn("inline-flex items-baseline", className)} {...props}>
        <span aria-hidden="true">{shown}</span>
        {caret ? (
          <motion.span
            aria-hidden="true"
            className="ml-0.5 inline-block text-muted-foreground"
            animate={reduce ? {} : { opacity: [1, 0, 1] }}
            transition={reduce ? undefined : { duration: 1, repeat: Infinity, ease: "linear" }}
          >
            {caret}
          </motion.span>
        ) : null}
      </span>
    );
  }
);
TypewriterWords.displayName = "TypewriterWords";

export { TypewriterWords };
