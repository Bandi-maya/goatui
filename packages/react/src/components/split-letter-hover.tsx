"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SplitLetterHoverProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text; letters lift in a wave while hovered. */
  text: string;
  /** Per-letter delay in ms. */
  stagger?: number;
}

/** Letters split into a rising wave while the text is hovered or focused. */
const SplitLetterHover = React.forwardRef<HTMLSpanElement, SplitLetterHoverProps>(
  ({ text, stagger = 20, className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        tabIndex={0}
        className={cn("group inline-block cursor-default font-bold tracking-tight text-foreground focus-visible:outline-none", className)}
        aria-label={text}
        {...props}
      >
        {text.split("").map((c, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="inline-block transition-transform duration-200 ease-out group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
            style={{ transitionDelay: `${i * stagger}ms` }}
          >
            {c === " " ? "\u00A0" : c}
          </span>
        ))}
      </span>
    );
  }
);
SplitLetterHover.displayName = "SplitLetterHover";

export { SplitLetterHover };
