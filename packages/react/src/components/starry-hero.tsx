"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HeroCtas, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface StarryHeroProps extends HeroBaseProps {
  /** Masthead corner labels, e.g. ["GOAT / UI", "EST. 2026"]. */
  masthead?: readonly [string, string];
  /** Number of sparkles. Default 26. */
  starCount?: number;
}

function star(i: number) {
  return {
    left: (i * 59 + 17) % 100,
    top: (i * 41 + 5) % 78,
    size: 2 + ((i * 5) % 3),
    delay: ((i * 23) % 40) / 10,
    dur: 2.6 + ((i * 17) % 30) / 10,
  };
}

/** Masthead hero with daylight sparkles behind the headline. */
const StarryHero = React.forwardRef<HTMLElement, StarryHeroProps>(
  ({ eyebrow, title, sub, masthead, starCount = 26, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("relative w-full overflow-hidden rounded-xl border border-border bg-card px-5 py-10 sm:px-8", className)} {...props}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {Array.from({ length: starCount }, (_, i) => {
            const s = star(i);
            return reduce ? (
              <span key={i} className="absolute rounded-full bg-primary/30" style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size }} />
            ) : (
              <motion.span
                key={i}
                className="absolute rounded-full bg-primary/50"
                style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size }}
                animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.4, 1] }}
                transition={{ repeat: Infinity, duration: s.dur, delay: s.delay }}
              />
            );
          })}
        </div>
        {masthead && (
          <div className="relative flex items-center justify-between border-b border-border pb-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <span>{masthead[0]}</span>
            <span>{masthead[1]}</span>
          </div>
        )}
        <div className="relative mx-auto max-w-xl py-8 text-center">
          {eyebrow && <p className="text-[11px] font-bold uppercase tracking-widest text-primary">{eyebrow}</p>}
          <HeroTitle className="mx-auto">{title}</HeroTitle>
          {sub && <HeroSub className="mx-auto">{sub}</HeroSub>}
          <div className="flex justify-center">
            <HeroCtas {...props} />
          </div>
        </div>
      </section>
    );
  }
);
StarryHero.displayName = "StarryHero";

export { StarryHero };
