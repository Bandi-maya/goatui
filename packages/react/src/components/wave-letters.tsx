"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WaveLettersProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text whose letters bob in a continuous wave. */
  text?: string;
  /** Delay between letters in ms. Default 90. */
  step?: number;
}

/** Letters bob up and settle in a continuous travelling wave. */
const WaveLetters = React.forwardRef<HTMLSpanElement, WaveLettersProps>(
  ({ text = "Wavy", step = 90, className, ...props }, ref) => (
    <span ref={ref} aria-label={text} className={cn("inline-block", className)} {...props}>
      {text.split("").map((c, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block animate-tx-wave motion-reduce:animate-none"
          style={{ animationDelay: `${i * step}ms` }}
        >
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  )
);
WaveLetters.displayName = "WaveLetters";

export { WaveLetters };
