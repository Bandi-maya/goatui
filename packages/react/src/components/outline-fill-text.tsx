"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OutlineFillTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text drawn as a stroke, then filled. */
  text?: string;
  /** Font size in px. Defaults to a fluid clamp. */
  size?: number;
  /** Fill sweep duration in seconds. Default 2.4. */
  duration?: number;
  /** Run the fill once instead of looping. Default true. */
  once?: boolean;
}

/** Stroke-only text whose solid fill sweeps in from the left. */
const OutlineFillText = React.forwardRef<HTMLSpanElement, OutlineFillTextProps>(
  ({ text = "Make an entrance", size, duration = 2.4, once = true, className, ...props }, ref) => (
    <span
      ref={ref}
      aria-label={text}
      className={cn(
        "relative inline-block max-w-full text-[clamp(1.75rem,8.5vw,3.25rem)] font-extrabold leading-[1.1]",
        className
      )}
      style={size ? { fontSize: size } : undefined}
      {...props}
    >
      <span aria-hidden className="text-transparent [-webkit-text-stroke:1.5px_hsl(var(--goat-foreground))]">
        {text}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 animate-tx-outline-fill text-foreground [clip-path:inset(0_100%_0_0)] motion-reduce:animate-none motion-reduce:[clip-path:inset(0_0_0_0)]"
        style={{ animationDuration: `${duration}s`, animationIterationCount: once ? 1 : undefined }}
      >
        {text}
      </span>
    </span>
  )
);
OutlineFillText.displayName = "OutlineFillText";

export { OutlineFillText };
