"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HeroCtas, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface RetroGridHeroProps extends HeroBaseProps {
  /** Small index line, e.g. "Est. 2026". */
  index?: string;
}

/** Retro hero: a solid sun and a perspective grid floor, solid shapes only. */
const RetroGridHero = React.forwardRef<HTMLElement, RetroGridHeroProps>(
  ({ eyebrow, title, sub, index, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("relative w-full overflow-hidden rounded-xl border border-border bg-card px-5 py-16 sm:px-8", className)} {...props}>
        <span aria-hidden="true" className="pointer-events-none absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-primary/20" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 overflow-hidden">
          <motion.div
            className="absolute inset-0 origin-bottom [background-image:linear-gradient(hsl(var(--border))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border))_1px,transparent_1px)] [background-size:40px_20px] [transform:perspective(300px)_rotateX(55deg)]"
            animate={reduce ? {} : { backgroundPosition: ["0px 0px", "0px 20px"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 1.2 }}
          />
        </div>
        <div className="relative max-w-xl">
          {index && <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{index}</p>}
          {eyebrow && <p className="mt-2 text-[11px] font-bold uppercase tracking-widest text-primary">{eyebrow}</p>}
          <HeroTitle>{title}</HeroTitle>
          {sub && <HeroSub>{sub}</HeroSub>}
          <HeroCtas {...props} />
        </div>
      </section>
    );
  }
);
RetroGridHero.displayName = "RetroGridHero";

export { RetroGridHero };
