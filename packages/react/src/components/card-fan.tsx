"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const pad2 = (n: number) => String(n).padStart(2, "0");

export interface CardFanItem {
  title: string;
  meta?: string;
  image?: React.ReactNode;
}

export interface CardFanProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: readonly CardFanItem[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  "aria-label": string;
}

/** A hand of cards pivoting from a point below the stage; tap a card or use arrow keys. */
const CardFan = React.forwardRef<HTMLDivElement, CardFanProps>(
  ({ items, index, defaultIndex, onIndexChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultIndex ?? Math.floor(items.length / 2));
    const idx = clamp(index ?? inner, 0, items.length - 1);
    const T = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 300, damping: 24, mass: 0.8 } as const);
    const setIdx = (n: number) => {
      const next = clamp(n, 0, items.length - 1);
      if (index === undefined) setInner(next);
      if (next !== idx) onIndexChange?.(next);
    };
    const cur = items[idx];
    return (
      <div ref={ref} className={cn("w-full max-w-lg", className)} {...props}>
        <div
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label={ariaLabel}
          className="relative flex h-48 items-end justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              setIdx(idx + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              setIdx(idx - 1);
            } else if (e.key === "Home") {
              e.preventDefault();
              setIdx(0);
            } else if (e.key === "End") {
              e.preventDefault();
              setIdx(items.length - 1);
            }
          }}
        >
          {items.map((pl, i) => {
            const d = i - idx;
            return (
              <motion.button
                key={pl.title}
                type="button"
                tabIndex={-1}
                aria-label={`${pl.title}, ${i + 1} of ${items.length}`}
                aria-current={d === 0}
                onClick={() => setIdx(i)}
                className="absolute bottom-0 flex h-40 w-28 origin-bottom flex-col overflow-hidden rounded-lg border border-border bg-card text-left shadow-md"
                initial={false}
                animate={{ rotate: d === 0 ? 0 : d * 5 + Math.sign(d) * 4, y: d === 0 ? -32 : Math.abs(d) * 3, scale: d === 0 ? 1.1 : 1 }}
                whileHover={d === 0 ? undefined : { y: -12 }}
                transition={T}
                style={{ zIndex: 20 - Math.abs(d) }}
              >
                <div className="h-20 w-full bg-secondary [&>*]:h-full [&>*]:w-full [&>*]:object-cover">{pl.image}</div>
                <span className="px-2 pt-1 text-[10px] tabular-nums text-muted-foreground">{pad2(i + 1)}</span>
                <b className="truncate px-2 text-xs font-semibold text-foreground">{pl.title}</b>
              </motion.button>
            );
          })}
        </div>
        <p className="mt-2 text-center text-sm">
          <b className="font-semibold text-foreground">{cur.title}</b>{" "}
          {cur.meta && <span className="tabular-nums text-muted-foreground">{cur.meta}</span>}
        </p>
      </div>
    );
  }
);
CardFan.displayName = "CardFan";

export { CardFan };
