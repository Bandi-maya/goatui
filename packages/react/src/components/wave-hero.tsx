"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HeroCtas, HeroEyebrow, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export type WaveHeroProps = HeroBaseProps;

/** Hero with twin tide waves drifting along the floor. */
const WaveHero = React.forwardRef<HTMLElement, WaveHeroProps>(
  ({ eyebrow, title, sub, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("relative w-full overflow-hidden rounded-xl border border-border bg-card px-5 pb-24 pt-12 sm:px-8", className)} {...props}>
        <div className="relative max-w-xl">
          {eyebrow && <HeroEyebrow>{eyebrow}</HeroEyebrow>}
          <HeroTitle>{title}</HeroTitle>
          {sub && <HeroSub>{sub}</HeroSub>}
          <HeroCtas {...props} />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0">
          <motion.svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="absolute bottom-0 h-16 w-[200%] fill-muted"
            animate={reduce ? {} : { x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 18 }}
          >
            <path d="M0,60 C200,110 400,10 600,60 C800,110 1000,10 1200,60 L1200,120 L0,120 Z" />
          </motion.svg>
          <motion.svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="absolute bottom-0 h-12 w-[200%] fill-primary/15"
            animate={reduce ? {} : { x: ["-50%", "0%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 14 }}
          >
            <path d="M0,70 C220,20 420,110 640,60 C860,10 1040,100 1200,55 L1200,120 L0,120 Z" />
          </motion.svg>
        </div>
      </section>
    );
  }
);
WaveHero.displayName = "WaveHero";

export { WaveHero };
