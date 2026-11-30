"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface ParticleFieldBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** How many particles rise. */
  count?: number;
  /** Rise distance in px. */
  rise?: number;
}

function seedRand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Small particles rising and fading, pure drift with no physics. Fills its parent (make it relative). */
const ParticleFieldBackground = React.forwardRef<HTMLDivElement, ParticleFieldBackgroundProps>(
  ({ count = 24, rise = 90, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const particles = React.useMemo(() => {
      const rand = seedRand(count * 2477 + 3);
      return Array.from({ length: count }, (_, i) => ({
        id: i,
        left: rand() * 100,
        size: 2 + rand() * 3,
        delay: rand() * 7,
        duration: 5 + rand() * 4,
        alt: i % 3 === 0,
      }));
    }, [count]);
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
        {...props}
      >
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className={cn("absolute rounded-sm", p.alt ? "bg-foreground/35" : "bg-primary/60")}
            style={{ left: `${p.left}%`, bottom: -10, width: p.size, height: p.size }}
            animate={reduce ? {} : { y: [0, -rise], opacity: [0, 0.9, 0] }}
            transition={
              reduce
                ? undefined
                : { duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear", times: [0, 0.15, 1] }
            }
          />
        ))}
      </div>
    );
  }
);
ParticleFieldBackground.displayName = "ParticleFieldBackground";

export { ParticleFieldBackground };
