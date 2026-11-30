"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface WeightShiftTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text; letters grow heavier in a wave while hovered. */
  text: string;
  /** Font weight at rest (variable font). */
  from?: number;
  /** Font weight under the pointer. */
  to?: number;
  /** Milliseconds of transition delay between letters. */
  stagger?: number;
}

/** Letters shift variable-font weight in sequence while the text is hovered or focused. */
const WeightShiftText = React.forwardRef<HTMLSpanElement, WeightShiftTextProps>(
  ({ text, from = 400, to = 800, stagger = 25, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [active, setActive] = React.useState(false);
    const on = active && !reduce;
    const letters = React.useMemo(() => Array.from(text), [text]);
    return (
      <span
        ref={ref}
        tabIndex={0}
        aria-label={text}
        className={cn("inline-block cursor-default outline-none", className)}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        {...props}
      >
        {letters.map((ch, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="inline-block whitespace-pre transition-all duration-300"
            style={{
              fontVariationSettings: `'wght' ${on ? to : from}`,
              transitionDelay: reduce ? "0ms" : `${i * stagger}ms`,
            }}
          >
            {ch}
          </span>
        ))}
      </span>
    );
  }
);
WeightShiftText.displayName = "WeightShiftText";

export { WeightShiftText };
