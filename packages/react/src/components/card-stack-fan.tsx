"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface CardStackFanProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Cards, front first. */
  cards: React.ReactNode[];
  /** Degrees between fanned cards. */
  spread?: number;
  /** Label for the toggle button region. */
  ariaLabel?: string;
}

/** A stack of cards that fans out on hover or focus; a tap toggles the fan on touch. */
const CardStackFan = React.forwardRef<HTMLDivElement, CardStackFanProps>(
  ({ cards, spread = 10, ariaLabel = "Card stack", className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [fanned, setFanned] = React.useState(false);
    const n = cards.length;
    const mid = (n - 1) / 2;

    return (
      <div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-pressed={fanned}
        className={cn(
          "relative grid h-64 w-52 cursor-pointer place-items-center outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
        onPointerEnter={() => setFanned(true)}
        onPointerLeave={() => setFanned(false)}
        onFocus={() => setFanned(true)}
        onBlur={() => setFanned(false)}
        onClick={() => setFanned((f) => !f)}
        {...props}
      >
        {cards.map((card, i) => {
          const angle = (i - mid) * spread;
          return (
            <motion.div
              key={i}
              className="absolute h-56 w-44 overflow-hidden rounded-xl border border-border bg-card shadow-lg"
              style={{ transformOrigin: "50% 120%", zIndex: i }}
              initial={false}
              animate={
                fanned
                  ? { rotate: angle, x: (i - mid) * 46, y: Math.abs(i - mid) * 6 }
                  : { rotate: (i - mid) * 1.5, x: (i - mid) * 3, y: -i * 4 }
              }
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 24 }}
            >
              {card}
            </motion.div>
          );
        })}
      </div>
    );
  }
);
CardStackFan.displayName = "CardStackFan";

export { CardStackFan };
