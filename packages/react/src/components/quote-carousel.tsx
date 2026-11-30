"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import {
  CircleBtn,
  Dots,
  ChevronLeftIcon,
  ChevronRightIcon,
  mod,
  useT,
  SOFT,
} from "./carousel-shared";

export interface QuoteItem {
  /** Quote body. */
  text: string;
  /** Attribution name; first letter becomes the avatar. */
  name: string;
  /** Attribution role / context. */
  role?: string;
}

export interface QuoteCarouselProps extends React.HTMLAttributes<HTMLElement> {
  /** Testimonials rotated with direction-aware motion. */
  quotes: readonly QuoteItem[];
  /** Controlled active index. */
  index?: number;
  /** Initial index when uncontrolled. */
  defaultIndex?: number;
  /** Called whenever the active quote changes. */
  onIndexChange?: (index: number) => void;
}

/** Text slides with direction-aware enter/exit motion. */
const QuoteCarousel = React.forwardRef<HTMLElement, QuoteCarouselProps>(
  ({ quotes, index, defaultIndex = 0, onIndexChange, className, ...props }, ref) => {
    const n = quotes.length;
    const [inner, setInner] = React.useState(defaultIndex);
    const current = index ?? inner;
    const [dir, setDir] = React.useState(0);
    const t = useT(SOFT);
    const reduce = useReducedMotion();

    const go = React.useCallback(
      (i: number) => {
        if (n === 0) return;
        const next = mod(i, n);
        setDir(next === 0 && current === n - 1 ? 1 : next === n - 1 && current === 0 ? -1 : next > current ? 1 : -1);
        if (index === undefined) setInner(next);
        if (next !== current) onIndexChange?.(next);
      },
      [n, current, index, onIndexChange]
    );

    const q = quotes[current];

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-xl select-none", className)}
        role="region"
        aria-roledescription="carousel"
        aria-label={props["aria-label"] ?? "Testimonials"}
        {...props}
      >
        <div className="relative overflow-hidden rounded-md border border-border bg-card p-5 shadow-sm sm:p-8">
          <span aria-hidden className="absolute -top-2 left-4 text-7xl font-black leading-none text-primary/15 sm:left-6">
            &ldquo;
          </span>
          <div className="relative min-h-[132px] sm:min-h-[120px]">
            <AnimatePresence mode="wait" custom={dir}>
              {q && (
                <motion.blockquote
                  key={current}
                  custom={dir}
                  initial={{ opacity: 0, x: reduce ? 0 : dir >= 0 ? 46 : -46 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduce ? 0 : dir >= 0 ? -46 : 46 }}
                  transition={t}
                  className="absolute inset-0"
                >
                  <p className="text-sm leading-relaxed text-foreground sm:text-base">{q.text}</p>
                  <footer className="mt-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {q.name[0]}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-foreground">{q.name}</span>
                      {q.role && <span className="block text-xs text-muted-foreground">{q.role}</span>}
                    </span>
                  </footer>
                </motion.blockquote>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between px-1">
          <Dots count={n} index={current} onPick={go} />
          <div className="flex gap-2">
            <CircleBtn label="Previous testimonial" onClick={() => go(current - 1)}>
              <ChevronLeftIcon />
            </CircleBtn>
            <CircleBtn label="Next testimonial" onClick={() => go(current + 1)}>
              <ChevronRightIcon />
            </CircleBtn>
          </div>
        </div>
      </section>
    );
  }
);
QuoteCarousel.displayName = "QuoteCarousel";

export { QuoteCarousel };
