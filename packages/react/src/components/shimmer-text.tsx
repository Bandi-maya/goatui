"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShimmerTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text whose letters light up in a slow travelling wave. */
  text?: string;
  /** Delay between letters in ms. Default 70. */
  step?: number;
}

/** A primary-colour shimmer travels across the letters in a loop. */
const ShimmerText = React.forwardRef<HTMLSpanElement, ShimmerTextProps>(
  ({ text = "Polished to a shine", step = 70, className, ...props }, ref) => (
    <span ref={ref} aria-label={text} className={cn("inline-block", className)} {...props}>
      {text.split("").map((c, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block animate-tx-letterwave motion-reduce:animate-none"
          style={{ animationDelay: `${i * step}ms` }}
        >
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  )
);
ShimmerText.displayName = "ShimmerText";

export { ShimmerText };
