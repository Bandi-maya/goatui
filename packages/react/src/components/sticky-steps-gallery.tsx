"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface StickyStep {
  src: string;
  alt?: string;
  title: string;
  /** Step body copy. */
  body: string;
}

export interface StickyStepsGalleryProps extends React.HTMLAttributes<HTMLElement> {
  /** Steps; the sticky photo swaps as each step scrolls past. */
  steps: readonly StickyStep[];
  /** Called when the active step changes. */
  onStepChange?: (index: number) => void;
}

/** Scrollytelling: a sticky photo swaps as steps scroll past in the right rail. */
const StickyStepsGallery = React.forwardRef<HTMLElement, StickyStepsGalleryProps>(
  ({ steps, onStepChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const scRef = React.useRef<HTMLDivElement>(null);
    const [idx, setIdx] = React.useState(0);
    const n = steps.length;

    const onScroll = () => {
      const el = scRef.current;
      if (!el || n === 0) return;
      const cards = el.querySelectorAll("[data-step]");
      let best = 0;
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        if (r.top < el.getBoundingClientRect().top + el.clientHeight * 0.5) best = i;
      });
      setIdx((a) => {
        if (best !== a) onStepChange?.(best);
        return best;
      });
    };

    const cur = n > 0 ? steps[Math.min(idx, n - 1)] : undefined;

    return (
      <section
        ref={ref}
        className={cn("w-full max-w-2xl select-none", className)}
        role="region"
        aria-roledescription="gallery"
        aria-label={props["aria-label"] ?? "Step-by-step gallery"}
        {...props}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="relative order-first overflow-hidden rounded-md border border-border shadow-sm sm:sticky sm:top-0 sm:h-72">
            {cur ? (
              <AnimatePresence initial={false} mode="wait">
                <motion.img
                  key={cur.src}
                  src={cur.src}
                  alt={cur.alt ?? cur.title}
                  initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.35 }}
                  className="h-40 w-full object-cover sm:h-72"
                  draggable={false}
                />
              </AnimatePresence>
            ) : null}
            <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-bold tabular-nums text-white">
              {Math.min(idx, n - 1) + 1} / {n}
            </span>
          </div>
          <div ref={scRef} onScroll={onScroll} className="h-72 space-y-2 overflow-y-auto pr-1 [scrollbar-width:thin]">
            {steps.map((s, i) => (
              <div
                key={s.src + i}
                data-step
                className={cn(
                  "rounded-md border p-3.5 shadow-sm transition-colors duration-300",
                  i === idx ? "border-primary bg-card" : "border-border bg-muted/40"
                )}
              >
                <span
                  className={cn(
                    "text-[10px] font-bold tabular-nums",
                    i === idx ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  STEP {i + 1}
                </span>
                <p className="mt-1 text-xs font-bold text-foreground">{s.title}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
            <div className="h-24" aria-hidden />
          </div>
        </div>
      </section>
    );
  }
);
StickyStepsGallery.displayName = "StickyStepsGallery";

export { StickyStepsGallery };
