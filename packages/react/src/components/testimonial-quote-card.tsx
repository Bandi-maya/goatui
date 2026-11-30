"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface TestimonialQuote {
  text: string;
  name: string;
  role?: string;
  stars?: number;
}

export interface TestimonialQuoteCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  quotes: readonly TestimonialQuote[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
}

/** A single-quote testimonial with star rating, chevron stepping and dots. */
const TestimonialQuoteCard = React.forwardRef<HTMLElement, TestimonialQuoteCardProps>(
  ({ quotes, index, defaultIndex = 0, onIndexChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultIndex);
    const idx = index ?? inner;
    const t = quotes[idx];
    if (!t) return null;
    const go = (d: number) => {
      const next = ((idx + d) % quotes.length + quotes.length) % quotes.length;
      if (index === undefined) setInner(next);
      onIndexChange?.(next);
    };
    const av = t.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    return (
      <figure ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        {t.stars !== undefined && (
          <span className="flex text-primary" aria-label={t.stars + " out of 5 stars"} role="img">
            {[1, 2, 3, 4, 5].map((s) => (
              <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill={s <= t.stars! ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </span>
        )}
        <div className="relative mt-2 min-h-16">
          <AnimatePresence initial={false} mode="wait">
            <motion.blockquote
              key={idx}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="text-sm leading-relaxed text-foreground"
            >
              {"“" + t.text + "”"}
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <figcaption className="mt-3 flex items-center gap-2.5">
          <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
            {av}
          </span>
          <div className="min-w-0">
            <strong className="block truncate text-xs font-semibold text-foreground">{t.name}</strong>
            {t.role && <span className="block truncate text-[11px] text-muted-foreground">{t.role}</span>}
          </div>
        </figcaption>
        <div className="mt-3 flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <span aria-hidden="true" className="flex gap-1.5">
            {quotes.map((_, d) => (
              <i key={d} className={cn("h-1.5 w-1.5 rounded-full", d === idx ? "bg-primary" : "bg-muted-foreground/30")} />
            ))}
          </span>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => go(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      </figure>
    );
  }
);
TestimonialQuoteCard.displayName = "TestimonialQuoteCard";

export { TestimonialQuoteCard };
