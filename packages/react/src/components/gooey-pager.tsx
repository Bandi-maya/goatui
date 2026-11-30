"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const pad2 = (n: number) => String(n).padStart(2, "0");

export interface GooeyStep {
  key: string;
  title: string;
  body?: string;
  image?: React.ReactNode;
}

export interface GooeyPagerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  steps: readonly GooeyStep[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  "aria-label": string;
}

/** Two blobs on different springs stretch and merge between dots as the slides page. */
const GooeyPager = React.forwardRef<HTMLDivElement, GooeyPagerProps>(
  ({ steps, index, defaultIndex = 0, onIndexChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const gid = React.useId().replace(/:/g, "");
    const N = steps.length;
    const [inner, setInner] = React.useState(defaultIndex);
    const idx = clamp(index ?? inner, 0, N - 1);
    const dir = React.useRef(1);
    const go = (n: number) => {
      const t = clamp(n, 0, N - 1);
      dir.current = t >= idx ? 1 : -1;
      if (index === undefined) setInner(t);
      if (t !== idx) onIndexChange?.(t);
    };
    const lead = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 420, damping: 30 } as const);
    const lag = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 150, damping: 20 } as const);
    const s = steps[idx];
    return (
      <div
        ref={ref}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(idx + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(idx - 1);
          }
        }}
        {...props}
      >
        <motion.div
          className="min-h-44"
          onPanEnd={(_, i) => {
            if (i.offset.x < -40) go(idx + 1);
            else if (i.offset.x > 40) go(idx - 1);
          }}
        >
          <AnimatePresence mode="wait" initial={false} custom={dir.current}>
            <motion.div
              key={idx}
              custom={dir.current}
              variants={{
                in: (d: number) => ({ x: reduce ? 0 : d * 56, opacity: 0 }),
                show: { x: 0, opacity: 1 },
                out: (d: number) => ({ x: reduce ? 0 : d * -56, opacity: 0 }),
              }}
              initial="in"
              animate="show"
              exit="out"
              transition={reduce ? { duration: 0 } : { duration: 0.24 }}
              className="flex flex-col gap-1"
            >
              <div className="relative mb-2 h-28 overflow-hidden rounded-lg bg-secondary [&>*]:h-full [&>*]:w-full [&>*]:object-cover" aria-hidden="true">
                {s.image}
                <span className="absolute right-2 top-2 rounded bg-black/40 px-1.5 py-0.5 text-xs tabular-nums text-white">{pad2(idx + 1)}</span>
              </div>
              <em className="text-[11px] font-medium uppercase tracking-wide not-italic text-muted-foreground">{s.key}</em>
              <b className="text-base font-bold text-foreground">{s.title}</b>
              {s.body && <p className="text-sm text-muted-foreground">{s.body}</p>}
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="relative h-6" style={{ width: (N - 1) * 20 + 16 }} aria-hidden="true">
            <svg width="0" height="0" focusable="false" style={{ position: "absolute" }}>
              <defs>
                <filter id={gid}>
                  <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="b" />
                  <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
                </filter>
              </defs>
            </svg>
            {steps.map((st, i) => (
              <i key={st.key} className="absolute top-1/2 block h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-border" style={{ left: i * 20 + 2 }} />
            ))}
            <div className="absolute inset-0" style={{ filter: `url(#${gid})` }}>
              <motion.b className="absolute top-1/2 block h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-primary" animate={{ x: idx * 20 }} transition={lead} />
              <motion.b className="absolute top-1/2 block h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-primary" animate={{ x: idx * 20 }} transition={lag} />
            </div>
          </div>
          <button
            type="button"
            onClick={() => (idx === N - 1 ? go(0) : go(idx + 1))}
            className="inline-flex h-11 items-center gap-1.5 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {idx === N - 1 ? "Start over" : "Next"}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    );
  }
);
GooeyPager.displayName = "GooeyPager";

export { GooeyPager };
