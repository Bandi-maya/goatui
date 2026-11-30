"use client";

import * as React from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface CountUpProps extends React.HTMLAttributes<HTMLSpanElement> {
  to: number;
  from?: number;
  /** Seconds. */
  duration?: number;
  /** Turns the animated number into text. Defaults to locale grouping with whole numbers. */
  format?: (n: number) => string;
  /** Count again each time it scrolls into view. */
  repeat?: boolean;
}

const DEFAULT = (n: number) => Math.round(n).toLocaleString("en-US");

/** A number that counts up when it scrolls into view. The accessible text is always the final value. */
const CountUp = React.forwardRef<HTMLSpanElement, CountUpProps>(({ to, from = 0, duration = 1.6, format = DEFAULT, repeat = false, className, ...props }, ref) => {
  const local = React.useRef<HTMLSpanElement>(null);
  React.useImperativeHandle(ref, () => local.current as HTMLSpanElement);
  const reduce = useReducedMotion();
  const inView = useInView(local, { once: !repeat, margin: "-10% 0px" });
  const [v, setV] = React.useState(from);
  React.useEffect(() => {
    if (!inView) return;
    if (reduce) return setV(to);
    const c = animate(from, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, reduce, from, to, duration]);
  return (
    <span ref={local} aria-label={format(to)} className={cn("tabular-nums", className)} {...props}>
      <span aria-hidden>{format(v)}</span>
    </span>
  );
});
CountUp.displayName = "CountUp";
export { CountUp };
