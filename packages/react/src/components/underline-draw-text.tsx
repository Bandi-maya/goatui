"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { assignRef, useInViewOnce } from "../lib/use-in-view-once";

export interface UnderlineDrawTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Key phrase the marker line draws under. */
  text?: string;
  /** Remaining sentence after the marked phrase. */
  suffix?: string;
}

/** A hand-drawn marker line draws itself under the key phrase in view. */
const UnderlineDrawText = React.forwardRef<HTMLSpanElement, UnderlineDrawTextProps>(
  ({ text = "Ship it", suffix = "before the meeting ends.", className, ...props }, ref) => {
    const { ref: inViewRef, seen } = useInViewOnce<HTMLSpanElement>();
    return (
      <span
        ref={(el) => {
          inViewRef.current = el;
          assignRef(ref, el);
        }}
        className={cn("inline-block text-[clamp(1.4rem,3.4vw,2rem)] font-semibold leading-[1.3] tracking-[-0.01em] text-foreground", className)}
        {...props}
      >
        <span className="relative whitespace-nowrap">
          {text}
          <svg
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            aria-hidden
            className="absolute -bottom-[0.18em] -left-[2%] h-[0.32em] w-[104%] overflow-visible"
          >
            <path
              d="M2 9 C 30 4, 60 11, 118 6"
              fill="none"
              vectorEffect="non-scaling-stroke"
              strokeWidth={3}
              strokeLinecap="round"
              strokeDasharray={140}
              strokeDashoffset={140}
              className={cn(
                "stroke-primary motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]",
                seen && "animate-tx-udraw"
              )}
            />
          </svg>
        </span>{" "}
        {suffix}
      </span>
    );
  }
);
UnderlineDrawText.displayName = "UnderlineDrawText";

export { UnderlineDrawText };
