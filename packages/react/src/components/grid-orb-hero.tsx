"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HeroCtas, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface GridOrbHeroProps extends HeroBaseProps {
  /** Small spec line, e.g. "48px module / 4px rhythm". */
  spec?: string;
}

/** Blueprint hero: faint grid backdrop, orbit rings and a tick rail. */
const GridOrbHero = React.forwardRef<HTMLElement, GridOrbHeroProps>(
  ({ eyebrow, title, sub, spec, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("relative w-full overflow-hidden rounded-xl border border-border bg-card px-5 py-12 sm:px-8", className)} {...props}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(hsl(var(--border))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border))_1px,transparent_1px)] [background-size:48px_48px]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16">
          <motion.span
            className="absolute h-48 w-48 rounded-full border border-border"
            animate={reduce ? {} : { rotate: 360 }}
            transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
          />
          <motion.span
            className="absolute left-6 top-6 h-36 w-36 rounded-full border border-border"
            animate={reduce ? {} : { rotate: -360 }}
            transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
          />
          <span className="absolute left-[84px] top-6 h-2 w-2 rounded-full bg-primary" />
        </div>
        <div className="relative max-w-xl">
          {spec && <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{spec}</p>}
          {eyebrow && <p className="mt-2 text-[11px] font-bold uppercase tracking-widest text-primary">{eyebrow}</p>}
          <HeroTitle>{title}</HeroTitle>
          {sub && <HeroSub>{sub}</HeroSub>}
          <HeroCtas {...props} />
        </div>
        <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 flex h-4 items-end justify-between px-2">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} className={cn("w-px bg-border", i % 4 === 0 ? "h-3" : "h-1.5")} />
          ))}
        </div>
      </section>
    );
  }
);
GridOrbHero.displayName = "GridOrbHero";

export { GridOrbHero };
