"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HeroCtas, HeroSub, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface RotatingWordHeroProps extends Omit<HeroBaseProps, "title"> {
  /** Text before the rotating word. */
  prefix: string;
  /** Text after it. */
  suffix?: string;
  words: readonly string[];
  /** Milliseconds per word. Default 2200. */
  interval?: number;
  title?: string;
}

/** Hero whose key term rotates, with a static word index on the side. */
const RotatingWordHero = React.forwardRef<HTMLElement, RotatingWordHeroProps>(
  ({ eyebrow, prefix, suffix, words, interval = 2200, sub, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [i, setI] = React.useState(0);
    React.useEffect(() => {
      if (reduce || words.length < 2) return;
      const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
      return () => clearInterval(t);
    }, [reduce, words.length, interval]);
    if (words.length === 0) return null;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full rounded-xl border border-border bg-card px-5 py-12 sm:px-8", className)} {...props}>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            {eyebrow && <p className="text-[11px] font-bold uppercase tracking-widest text-primary">{eyebrow}</p>}
            <h1 className="mt-2 text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl">
              {prefix}{" "}
              <span className="relative inline-block min-w-32 align-baseline">
                <AnimatePresence initial={false} mode="wait">
                  <motion.span
                    key={i}
                    initial={reduce ? { opacity: 0 } : { y: 14, opacity: 0 }}
                    animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { y: -14, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="inline-block text-primary"
                  >
                    {words[i]}
                  </motion.span>
                </AnimatePresence>
              </span>
              {suffix && (
                <>
                  <br />
                  {suffix}
                </>
              )}
            </h1>
            {sub && <HeroSub>{sub}</HeroSub>}
            <HeroCtas {...props} />
          </div>
          <div aria-hidden="true" className="flex flex-wrap gap-1.5 sm:max-w-44 sm:flex-col sm:items-end">
            {words.map((w, k) => (
              <span
                key={w}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  k === i ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"
                )}
              >
                {w}
              </span>
            ))}
          </div>
        </div>
      </section>
    );
  }
);
RotatingWordHero.displayName = "RotatingWordHero";

export { RotatingWordHero };
