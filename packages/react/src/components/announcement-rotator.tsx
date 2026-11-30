"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface AnnouncementRotatorProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: readonly string[];
  /** Milliseconds each announcement stays. Default 4000. */
  interval?: number;
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Called when the dismiss button is pressed. The bar hides itself when uncontrolled. */
  onDismiss?: () => void;
  "aria-label"?: string;
}

/** A slim bar cycling announcements with a vertical spring flip; step manually, pause on hover, dismiss. */
const AnnouncementRotator = React.forwardRef<HTMLElement, AnnouncementRotatorProps>(
  ({ items, interval = 4000, index, defaultIndex = 0, onIndexChange, onDismiss, className, "aria-label": ariaLabel = "Announcements", ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultIndex);
    const idx = index ?? inner;
    const [paused, setPaused] = React.useState(false);
    const [hidden, setHidden] = React.useState(false);
    const go = React.useCallback(
      (n: number) => {
        const t = ((n % items.length) + items.length) % items.length;
        if (index === undefined) setInner(t);
        if (t !== idx) onIndexChange?.(t);
      },
      [items.length, index, idx, onIndexChange]
    );
    React.useEffect(() => {
      if (paused || hidden || items.length < 2) return;
      const id = setInterval(() => go(idx + 1), interval);
      return () => clearInterval(id);
    }, [paused, hidden, interval, idx, go, items.length]);
    if (hidden || items.length === 0) return null;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
        <div
          className="flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-3 pr-1.5 shadow-sm"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-primary">
            <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" />
          </svg>
          <div className="relative h-5 min-w-0 flex-1 overflow-hidden" aria-live="polite">
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={idx}
                initial={reduce ? { opacity: 0 } : { y: 14, opacity: 0 }}
                animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { y: -14, opacity: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 block truncate text-[11px] font-medium leading-5 text-foreground"
              >
                {items[idx]}
              </motion.span>
            </AnimatePresence>
          </div>
          <button
            type="button"
            aria-label="Previous announcement"
            onClick={() => go(idx - 1)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6" /></svg>
          </button>
          <button
            type="button"
            aria-label="Next announcement"
            onClick={() => go(idx + 1)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </button>
          <button
            type="button"
            aria-label="Dismiss announcements"
            onClick={() => {
              setHidden(true);
              onDismiss?.();
            }}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>
      </section>
    );
  }
);
AnnouncementRotator.displayName = "AnnouncementRotator";

export { AnnouncementRotator };
