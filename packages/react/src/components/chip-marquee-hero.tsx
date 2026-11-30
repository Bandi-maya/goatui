"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HeroCtas, HeroEyebrow, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface ChipMarqueeHeroProps extends HeroBaseProps {
  /** Chips streaming along the floor. */
  chips: readonly string[];
}

/** Hero with a stream of family chips flowing underneath. */
const ChipMarqueeHero = React.forwardRef<HTMLElement, ChipMarqueeHeroProps>(
  ({ eyebrow, title, sub, chips, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full overflow-hidden rounded-xl border border-border bg-card px-5 pb-0 pt-12 sm:px-8", className)} {...props}>
        <div className="max-w-xl">
          {eyebrow && <HeroEyebrow>{eyebrow}</HeroEyebrow>}
          <HeroTitle>{title}</HeroTitle>
          {sub && <HeroSub>{sub}</HeroSub>}
          <HeroCtas {...props} />
        </div>
        <div aria-hidden="true" className="mt-8 overflow-hidden border-t border-border py-3 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          {reduce ? (
            <div className="flex gap-2 overflow-x-auto">
              {chips.map((c) => (
                <span key={c} className="shrink-0 rounded-full border border-border bg-muted/40 px-3 py-1 text-[11px] font-semibold text-foreground">{c}</span>
              ))}
            </div>
          ) : (
            <motion.div className="flex w-max gap-2" animate={{ x: ["0%", "-50%"] }} transition={{ repeat: Infinity, ease: "linear", duration: Math.max(8, chips.length * 1.6) }}>
              {[...chips, ...chips].map((c, i) => (
                <span key={i} className="shrink-0 rounded-full border border-border bg-muted/40 px-3 py-1 text-[11px] font-semibold text-foreground">{c}</span>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    );
  }
);
ChipMarqueeHero.displayName = "ChipMarqueeHero";

export { ChipMarqueeHero };
