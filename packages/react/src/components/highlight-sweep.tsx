"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { assignRef, useInViewOnce } from "../lib/use-in-view-once";

export interface HighlightSweepProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text the marker stroke draws behind. */
  text?: string;
}

/** A marker highlight sweeps in behind the words when they become visible. */
const HighlightSweep = React.forwardRef<HTMLSpanElement, HighlightSweepProps>(
  ({ text = "worth remembering", className, ...props }, ref) => {
    const { ref: inViewRef, seen } = useInViewOnce<HTMLSpanElement>();
    return (
      <span
        ref={(el) => {
          inViewRef.current = el;
          assignRef(ref, el);
        }}
        className={cn(
          "relative bg-[linear-gradient(to_right,hsl(var(--goat-warning)/0.4),hsl(var(--goat-warning)/0.4))] bg-no-repeat px-[0.18em] [background-position:0_62%] [transition:background-size_0.9s_cubic-bezier(0.22,1,0.36,1)_0.15s]",
          "motion-reduce:bg-[length:100%_46%] motion-reduce:transition-none",
          seen ? "bg-[length:100%_46%]" : "bg-[length:0%_46%]",
          className
        )}
        {...props}
      >
        {text}
      </span>
    );
  }
);
HighlightSweep.displayName = "HighlightSweep";

export { HighlightSweep };
