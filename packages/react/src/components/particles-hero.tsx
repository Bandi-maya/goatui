"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HeroCtas, HeroEyebrow, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface ParticlesHeroProps extends HeroBaseProps {
  /** Number of drifting particles along the floor. Default 18. */
  particleCount?: number;
}

function seed(i: number) {
  return {
    left: (i * 53 + 7) % 100,
    size: 3 + ((i * 7) % 4),
    delay: ((i * 31) % 70) / 10,
    dur: 6 + ((i * 13) % 40) / 10,
  };
}

/** Hero with a field of particles drifting up along the floor. */
const ParticlesHero = React.forwardRef<HTMLElement, ParticlesHeroProps>(
  ({ eyebrow, title, sub, particleCount = 18, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("relative w-full overflow-hidden rounded-xl border border-border bg-card px-5 py-12 sm:px-8", className)} {...props}>
        <div className="relative max-w-xl">
          {eyebrow && <HeroEyebrow>{eyebrow}</HeroEyebrow>}
          <HeroTitle>{title}</HeroTitle>
          {sub && <HeroSub>{sub}</HeroSub>}
          <HeroCtas {...props} />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24">
          {Array.from({ length: particleCount }, (_, i) => {
            const p = seed(i);
            return reduce ? (
              <span key={i} className="absolute bottom-2 rounded-full bg-primary/30" style={{ left: `${p.left}%`, width: p.size, height: p.size }} />
            ) : (
              <motion.span
                key={i}
                className="absolute bottom-0 rounded-full bg-primary/40"
                style={{ left: `${p.left}%`, width: p.size, height: p.size }}
                animate={{ y: [0, -72], opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: p.dur, delay: p.delay, ease: "easeOut" }}
              />
            );
          })}
        </div>
      </section>
    );
  }
);
ParticlesHero.displayName = "ParticlesHero";

export { ParticlesHero };
