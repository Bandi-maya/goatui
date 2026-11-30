"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { assignRef, useInViewOnce } from "../lib/use-in-view-once";

export interface LetterRiseProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text whose letters cascade up when scrolled into view. */
  text?: string;
  /** Delay between letters in ms. Default 34. */
  stagger?: number;
}

/** Letters rise and un-rotate one by one the first time the text is visible. */
const LetterRise = React.forwardRef<HTMLSpanElement, LetterRiseProps>(
  ({ text = "Rise and shine", stagger = 34, className, ...props }, ref) => {
    const { ref: inViewRef, seen } = useInViewOnce<HTMLSpanElement>();
    return (
      <span
        ref={(el) => {
          inViewRef.current = el;
          assignRef(ref, el);
        }}
        aria-label={text}
        className={cn("inline-block", className)}
        {...props}
      >
        {text.split("").map((c, i) => (
          <span
            key={i}
            aria-hidden
            className={cn(
              "inline-block transition-[opacity,transform] duration-500 ease-out-strong",
              "motion-reduce:translate-y-0 motion-reduce:rotate-0 motion-reduce:opacity-100 motion-reduce:transition-none",
              seen ? "translate-y-0 rotate-0 opacity-100" : "translate-y-[0.7em] rotate-[4deg] opacity-0"
            )}
            style={{ transitionDelay: `${i * stagger}ms` }}
          >
            {c === " " ? " " : c}
          </span>
        ))}
      </span>
    );
  }
);
LetterRise.displayName = "LetterRise";

export { LetterRise };
