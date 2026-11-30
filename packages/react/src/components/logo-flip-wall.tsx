"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const mod = (n: number, m: number) => ((n % m) + m) % m;

export interface LogoFlipWallProps extends React.HTMLAttributes<HTMLElement> {
  /** Brand names cycled through the wall. */
  brands: readonly string[];
  /** Milliseconds between flips. Default 1400. */
  interval?: number;
  "aria-label": string;
}

/** A grid of brand tiles; a single clock flips exactly one tile per tick, so two never swap at once. */
const LogoFlipWall = React.forwardRef<HTMLElement, LogoFlipWallProps>(
  ({ brands, interval = 1400, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const COLS = 4;
    const [counts, setCounts] = React.useState<number[]>(() => Array.from({ length: COLS }, (_, i) => i));
    React.useEffect(() => {
      if (reduce || brands.length < 2) return;
      const id = setInterval(() => {
        setCounts((c) => {
          const next = [...c];
          const min = Math.min(...c);
          const col = c.findIndex((v) => v === min);
          next[col] = min + 1;
          return next;
        });
      }, interval);
      return () => clearInterval(id);
    }, [reduce, interval, brands.length]);
    const flip = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 380, damping: 28 } as const);
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          {counts.map((n, c) => {
            const brand = brands[mod(n + c * 2, brands.length)];
            return (
              <div key={c} className="relative h-14 sm:h-16 [perspective:500px]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={brand}
                    initial={{ rotateX: -90, opacity: 0 }}
                    animate={{ rotateX: 0, opacity: 1 }}
                    exit={{ rotateX: 90, opacity: 0 }}
                    transition={flip}
                    className="absolute inset-0 flex items-center justify-center gap-2 rounded-md border border-border bg-card opacity-75 shadow-sm transition-opacity hover:opacity-100"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-muted text-[11px] font-black text-primary" aria-hidden="true">
                      {brand[0]}
                    </span>
                    <span className="text-xs font-bold tracking-wide text-foreground sm:text-sm">{brand}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    );
  }
);
LogoFlipWall.displayName = "LogoFlipWall";

export { LogoFlipWall };
