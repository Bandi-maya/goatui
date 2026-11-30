"use client";

import * as React from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface CounterTickerProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Target number. */
  value: number;
  /** Count duration in seconds. */
  duration?: number;
  /** Decimal places shown. */
  decimals?: number;
  /** Text before the number, e.g. "$". */
  prefix?: string;
  /** Text after the number, e.g. "%" or "k". */
  suffix?: string;
  /** Small label under the number. */
  label?: string;
  /** Group digits with locale separators. */
  grouped?: boolean;
}

/** A number that ticks up when it scrolls into view. */
const CounterTicker = React.forwardRef<HTMLSpanElement, CounterTickerProps>(
  ({ value, duration = 1.6, decimals = 0, prefix = "", suffix = "", label, grouped = true, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLSpanElement>(null);
    const inView = useInView(innerRef, { once: true, margin: "-10% 0px" });
    const [val, setVal] = React.useState(0);

    React.useEffect(() => {
      if (!inView) return;
      if (reduce) {
        setVal(value);
        return;
      }
      const controls = animate(0, value, {
        duration,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (v) => setVal(v),
      });
      return () => controls.stop();
    }, [inView, value, duration, reduce]);

    const shown = decimals > 0
      ? val.toFixed(decimals)
      : grouped
        ? Math.round(val).toLocaleString("en-US")
        : String(Math.round(val));

    return (
      <span ref={ref} className={cn("inline-flex flex-col", className)} {...props}>
        <span ref={innerRef} className="text-3xl font-black tabular-nums tracking-tight text-foreground">
          {prefix}
          {shown}
          {suffix}
        </span>
        {label ? <span className="text-xs text-muted-foreground">{label}</span> : null}
      </span>
    );
  }
);
CounterTicker.displayName = "CounterTicker";

export { CounterTicker };
