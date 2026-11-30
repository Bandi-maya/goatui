"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const mod = (n: number, m: number) => ((n % m) + m) % m;

export interface ColorwayItem {
  name: string;
  /** CSS colour used for the dot and the scene accent. */
  color: string;
  /** CSS colour for the stage background while this item is active. */
  background?: string;
  /** Price shown on the odometer. */
  price?: number;
  /** Custom artwork; a simple swatch shape renders when omitted. */
  image?: React.ReactNode;
}

function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dir === "prev" ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
    </svg>
  );
}

function Digit({ d, reduce }: { d: number; reduce: boolean }) {
  return (
    <span className="inline-block h-8 w-5 overflow-hidden text-center">
      <motion.span className="flex flex-col" initial={false} animate={{ y: -d * 32 }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 22 }}>
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} className="flex h-8 items-center justify-center text-xl font-bold tabular-nums not-italic text-foreground">
            {i}
          </i>
        ))}
      </motion.span>
    </span>
  );
}

export interface ColorwayShowcaseProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: readonly ColorwayItem[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  "aria-label": string;
}

/** The scene changes colour, the artwork swaps in with a tilt and the price rolls like an odometer. */
const ColorwayShowcase = React.forwardRef<HTMLDivElement, ColorwayShowcaseProps>(
  ({ items, index, defaultIndex = 0, onIndexChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const N = items.length;
    const [inner, setInner] = React.useState(defaultIndex);
    const idx = mod(index ?? inner, N);
    const dir = React.useRef(1);
    const go = (n: number) => {
      const t = mod(n, N);
      dir.current = n > idx ? 1 : -1;
      if (index === undefined) setInner(t);
      if (t !== idx) onIndexChange?.(t);
    };
    const v = items[idx];
    const digits = v.price !== undefined ? String(v.price).padStart(2, "0").split("").map(Number) : [];
    const SOFT = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 240, damping: 26 } as const);
    return (
      <div
        ref={ref}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        className={cn("w-full max-w-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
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
          className="relative flex h-64 items-center justify-center overflow-hidden rounded-xl border border-border"
          animate={{ backgroundColor: v.background ?? "hsl(var(--muted))" }}
          transition={reduce ? { duration: 0 } : { duration: 0.6 }}
        >
          <AnimatePresence mode="popLayout" initial={false} custom={dir.current}>
            <motion.div
              key={idx}
              aria-hidden="true"
              custom={dir.current}
              variants={{
                in: (d: number) => ({ x: reduce ? 0 : d * 120, rotate: reduce ? 0 : d * 14, opacity: 0, scale: 0.85 }),
                show: { x: 0, rotate: 0, opacity: 1, scale: 1 },
                out: (d: number) => ({ x: reduce ? 0 : d * -120, rotate: reduce ? 0 : d * -14, opacity: 0, scale: 0.85 }),
              }}
              initial="in"
              animate="show"
              exit="out"
              transition={SOFT}
              className="flex h-40 w-40 items-center justify-center"
            >
              {v.image ?? <span className="block h-32 w-24 rounded-b-full rounded-t-lg shadow-lg" style={{ background: v.color }} />}
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
            <button type="button" aria-label="Previous colourway" onClick={() => go(idx - 1)} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-card/80 text-foreground shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Chevron dir="prev" />
            </button>
            <button type="button" aria-label="Next colourway" onClick={() => go(idx + 1)} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-card/80 text-foreground shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Chevron dir="next" />
            </button>
          </div>
        </motion.div>
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-border bg-card p-3">
          <div className="flex min-w-0 flex-1 flex-col">
            <b className="truncate text-sm font-semibold text-foreground">{v.name}</b>
          </div>
          {v.price !== undefined && (
            <div className="flex items-baseline" role="text" aria-label={`Price ${v.price}`}>
              <em className="mr-0.5 text-sm not-italic text-muted-foreground">$</em>
              {digits.map((d, i) => (
                <Digit key={i} d={d} reduce={!!reduce} />
              ))}
            </div>
          )}
          <div className="flex gap-2" role="tablist" aria-label="Colourway">
            {items.map((q, i) => (
              <button
                key={q.name}
                type="button"
                role="tab"
                aria-selected={i === idx}
                aria-label={q.name}
                onClick={() => go(i)}
                className="inline-flex h-11 w-11 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className={cn("block h-5 w-5 rounded-full border border-black/10", i === idx && "ring-2 ring-ring ring-offset-2 ring-offset-card")} style={{ background: q.color }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }
);
ColorwayShowcase.displayName = "ColorwayShowcase";

export { ColorwayShowcase };
