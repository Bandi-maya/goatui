"use client";

import * as React from "react";
import { useMotionValueEvent, useScroll, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollCounterProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Number reached at full scroll progress. */
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** Progress is measured through this element instead of the whole page. */
  scoped?: boolean;
}

/** A counter tied to scroll progress; the number climbs as the page (or the component) scrolls. */
const ScrollCounter = React.forwardRef<HTMLSpanElement, ScrollCounterProps>(
  ({ target, decimals = 0, prefix = "", suffix = "", scoped = false, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const inner = React.useRef<HTMLSpanElement | null>(null);
    const { scrollYProgress } = useScroll(
      scoped
        ? { target: inner as React.RefObject<HTMLElement>, offset: ["start end", "end start"] }
        : undefined
    );
    const [value, setValue] = React.useState(0);

    useMotionValueEvent(scrollYProgress, "change", (p) => {
      setValue(Math.max(0, Math.min(1, reduce ? 1 : p)) * target);
    });

    const shown = reduce ? target : value;
    return (
      <span
        ref={(node) => {
          (inner as React.MutableRefObject<HTMLSpanElement | null>).current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("tabular-nums", className)}
        {...props}
      >
        {prefix}
        {shown.toFixed(decimals)}
        {suffix}
      </span>
    );
  }
);
ScrollCounter.displayName = "ScrollCounter";

export { ScrollCounter };
