"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface MeteorStreaksBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** How many streaks cross the sky. */
  count?: number;
}

function seedRand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Diagonal meteor streaks crossing behind content. Fills its parent (make it relative, usually dark). */
const MeteorStreaksBackground = React.forwardRef<HTMLDivElement, MeteorStreaksBackgroundProps>(
  ({ count = 6, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const meteors = React.useMemo(() => {
      const rand = seedRand(count * 4253 + 7);
      return Array.from({ length: count }, (_, i) => ({
        id: i,
        left: 10 + rand() * 90,
        top: -10 + rand() * 40,
        delay: rand() * 6,
        duration: 1.6 + rand() * 1.4,
        repeat: 4 + rand() * 5,
        length: 60 + rand() * 50,
      }));
    }, [count]);
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
        {...props}
      >
        {meteors.map((m) => (
          <motion.span
            key={m.id}
            className="absolute rotate-[215deg] rounded-full"
            style={{
              left: `${m.left}%`,
              top: `${m.top}%`,
              width: m.length,
              height: 1.5,
              background:
                "hsl(199 89% 75% / 0.9)",
            }}
            animate={
              reduce
                ? {}
                : { x: [0, -420], y: [0, 420], opacity: [0, 1, 0] }
            }
            transition={
              reduce
                ? undefined
                : { duration: m.duration, delay: m.delay, repeat: Infinity, repeatDelay: m.repeat, ease: "linear" }
            }
          />
        ))}
      </div>
    );
  }
);
MeteorStreaksBackground.displayName = "MeteorStreaksBackground";

export { MeteorStreaksBackground };
