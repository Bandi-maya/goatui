"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/nav-icons";

export interface PagerDotsProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  count: number;
  /** Controlled index, 0-based. */
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Wrap from the last dot back to the first. */
  loop?: boolean;
}

/** Carousel-style dots with a stretching active dot and arrow buttons. */
const PagerDots = React.forwardRef<HTMLElement, PagerDotsProps>(
  ({ count, index, defaultIndex = 0, onIndexChange, loop = false, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultIndex);
    const current = Math.min(Math.max(index ?? inner, 0), Math.max(count - 1, 0));
    const go = (i: number) => {
      let n = i;
      if (loop) n = (i + count) % count;
      n = Math.min(Math.max(n, 0), count - 1);
      if (index === undefined) setInner(n);
      if (n !== current) onIndexChange?.(n);
    };
    const arrow =
      "inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

    return (
      <nav ref={ref} aria-label="Pagination" className={cn("flex items-center justify-center gap-1", className)} {...props}>
        <button type="button" aria-label="Previous" disabled={!loop && current === 0} onClick={() => go(current - 1)} className={arrow}>
          <ChevronLeftIcon className="h-4 w-4" />
        </button>
        <div className="flex items-center">
          {Array.from({ length: count }, (_, i) => (
            <button key={i} type="button" aria-label={`Go to ${i + 1} of ${count}`} aria-current={i === current ? "true" : undefined} onClick={() => go(i)} className="group flex h-9 w-5 items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <motion.span
                aria-hidden
                initial={false}
                animate={{ width: i === current ? 18 : 6 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 30 }}
                className={cn("block h-1.5 rounded-full transition-colors", i === current ? "bg-primary" : "bg-border group-hover:bg-muted-foreground")}
              />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next" disabled={!loop && current === count - 1} onClick={() => go(current + 1)} className={arrow}>
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </nav>
    );
  }
);
PagerDots.displayName = "PagerDots";

export { PagerDots };
