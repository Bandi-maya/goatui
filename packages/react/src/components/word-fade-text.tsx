"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface WordFadeTextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Text; words fade up one by one when the paragraph enters view. */
  text: string;
  /** Stagger between words in seconds. */
  stagger?: number;
  /** Replay each time it enters view instead of once. */
  replay?: boolean;
}

/** Words fade in one after another as the paragraph scrolls into view. */
const WordFadeText = React.forwardRef<HTMLParagraphElement, WordFadeTextProps>(
  ({ text, stagger = 0.05, replay = false, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLSpanElement>(null);
    const inView = useInView(innerRef, { once: !replay, margin: "-10% 0px" });
    const words = React.useMemo(() => text.split(" "), [text]);

    return (
      <p ref={ref} className={cn("select-none text-base leading-relaxed text-foreground", className)} {...props}>
        <span ref={innerRef} aria-label={text}>
          {words.map((w, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="inline-block"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={inView ? { opacity: 1, y: 0 } : reduce ? {} : { opacity: 0, y: 6 }}
              transition={{ duration: 0.35, delay: reduce ? 0 : i * stagger, ease: "easeOut" }}
            >
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          ))}
        </span>
      </p>
    );
  }
);
WordFadeText.displayName = "WordFadeText";

export { WordFadeText };
