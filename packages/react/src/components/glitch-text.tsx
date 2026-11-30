"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlitchTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text that fires short clip-path glitch bursts, then stays calm. */
  text?: string;
}

/** Short RGB-split glitch bursts loop over the text with long calm gaps. */
const GlitchText = React.forwardRef<HTMLSpanElement, GlitchTextProps>(
  ({ text = "SIGNAL LOST", className, ...props }, ref) => (
    <span
      ref={ref}
      data-text={text}
      className={cn(
        "relative inline-block tracking-[0.08em]",
        "before:absolute before:inset-0 before:text-primary before:opacity-0 before:content-[attr(data-text)] before:animate-tx-glitch-a",
        "after:absolute after:inset-0 after:text-destructive after:opacity-0 after:content-[attr(data-text)] after:animate-tx-glitch-b",
        "motion-reduce:before:hidden motion-reduce:after:hidden",
        className
      )}
      {...props}
    >
      {text}
    </span>
  )
);
GlitchText.displayName = "GlitchText";

export { GlitchText };
