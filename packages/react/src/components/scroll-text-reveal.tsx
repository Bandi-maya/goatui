"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ScrollTextRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Lines; each slides up out of its mask as the block scrolls into view. */
  lines: readonly string[];
  /** Stagger between lines in seconds. */
  stagger?: number;
  /** Reveal each time it enters view instead of once. */
  replay?: boolean;
}

/** Masked lines slide up one after another when scrolled into view. */
const ScrollTextReveal = React.forwardRef<HTMLDivElement, ScrollTextRevealProps>(
  ({ lines, stagger = 0.08, replay = false, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const innerRef = React.useRef<HTMLDivElement>(null);
    const inView = useInView(innerRef, { once: !replay, margin: "-10% 0px" });

    return (
      <div ref={ref} className={cn("select-none", className)} {...props}>
        <div ref={innerRef}>
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className="block text-2xl font-bold tracking-tight text-foreground sm:text-4xl"
                initial={reduce ? false : { y: "110%" }}
                animate={inView ? { y: 0 } : reduce ? {} : { y: "110%" }}
                transition={{ duration: 0.55, delay: reduce ? 0 : i * stagger, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </div>
      </div>
    );
  }
);
ScrollTextReveal.displayName = "ScrollTextReveal";

export { ScrollTextReveal };
