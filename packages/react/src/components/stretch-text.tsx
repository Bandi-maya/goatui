"use client";

import * as React from "react";
import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface StretchTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text whose letters grow bolder near the pointer. */
  text?: string;
}

/** Letters grow heavier and lift where the pointer is, easing off with distance. */
const StretchText = React.forwardRef<HTMLSpanElement, StretchTextProps>(
  ({ text = "HOVER THE WEIGHT", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [hot, setHot] = useState<number | null>(null);
    return (
      <span
        ref={ref}
        aria-label={text}
        className={cn("inline-block", className)}
        onPointerLeave={() => setHot(null)}
        {...props}
      >
        {text.split("").map((c, i) => {
          const near = hot === null ? 0 : Math.max(0, 1 - Math.abs(i - hot) / 2.4);
          return (
            <span
              key={i}
              aria-hidden
              className="inline-block tracking-[0.04em] transition-[font-weight,transform] duration-150 ease-out-strong"
              onPointerEnter={() => setHot(i)}
              style={{
                fontWeight: 500 + Math.round(near * 300),
                transform: reduce ? undefined : `translateY(${-near * 3}px)`,
              }}
            >
              {c === " " ? " " : c}
            </span>
          );
        })}
      </span>
    );
  }
);
StretchText.displayName = "StretchText";

export { StretchText };
