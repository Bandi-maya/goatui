"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { IconChevronLeft, IconChevronRight, useMotionOk } from "../lib/sections";
import { cn } from "../lib/utils";
import type { TestimonialItem } from "./testimonials-wall";

export interface TestimonialsChevronCarouselProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  "aria-label": string;
  items?: TestimonialItem[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
}

/** One quote at a time, stepped with chevron buttons or the arrow keys. */
const TestimonialsChevronCarousel = React.forwardRef<HTMLElement, TestimonialsChevronCarouselProps>(
  ({ className, "aria-label": ariaLabel, items = [], index, defaultIndex = 0, onIndexChange, ...props }, ref) => {
    const ok = useMotionOk();
    const [inner, setInner] = React.useState(defaultIndex);
    const n = items.length;
    const i = n === 0 ? 0 : Math.min(index ?? inner, n - 1);
    const go = (next: number) => {
      if (next < 0 || next > n - 1) return;
      if (index === undefined) setInner(next);
      onIndexChange?.(next);
    };
    const onKeys = (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(i - 1);
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(i + 1);
      }
    };
    const btn = cn(
      "flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:bg-muted",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40 disabled:hover:bg-card"
    );
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} onKeyDown={onKeys} {...props}>
        <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
          {items[i] && (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: ok ? 8 : 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-xl border border-border bg-card px-4 py-3"
              aria-live="polite"
            >
              <blockquote className="break-words text-sm text-foreground">&ldquo;{items[i].quote}&rdquo;</blockquote>
              <figcaption className="mt-1 text-xs text-muted-foreground">
                {items[i].author}
                {items[i].role ? ` · ${items[i].role}` : ""}
              </figcaption>
            </motion.figure>
          )}
          <div className="mt-3 flex items-center gap-2">
            <button type="button" aria-label="Previous testimonial" disabled={i === 0} onClick={() => go(i - 1)} className={btn}>
              <IconChevronLeft size={16} />
            </button>
            <span className="text-xs tabular-nums text-muted-foreground">
              {n === 0 ? 0 : i + 1} / {n}
            </span>
            <button type="button" aria-label="Next testimonial" disabled={i >= n - 1} onClick={() => go(i + 1)} className={btn}>
              <IconChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    );
  }
);
TestimonialsChevronCarousel.displayName = "TestimonialsChevronCarousel";

export { TestimonialsChevronCarousel };
