"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const mod = (n: number, m: number) => ((n % m) + m) % m;
const pad2 = (n: number) => String(n).padStart(2, "0");

export interface LoopCarouselItem {
  title: string;
  sub?: string;
  image?: React.ReactNode;
}

function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dir === "prev" ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
    </svg>
  );
}

export interface LoopCarouselProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: readonly LoopCarouselItem[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  "aria-label": string;
}

/** An endless ring of cards: the centre one grows, and items that wrap teleport unseen. */
const LoopCarousel = React.forwardRef<HTMLDivElement, LoopCarouselProps>(
  ({ items, index, defaultIndex = 0, onIndexChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const N = items.length;
    const [inner, setInner] = React.useState(defaultIndex);
    const idx = mod(index ?? inner, N);
    const [u, setU] = React.useState(1);
    const box = React.useRef<HTMLDivElement>(null);
    React.useLayoutEffect(() => {
      const el = box.current;
      if (!el) return;
      const fit = () => setU(clamp(el.clientWidth / 340, 0.6, 1));
      fit();
      const ro = new ResizeObserver(fit);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);
    const T = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 280, damping: 28, mass: 0.9 } as const);
    const go = (n: number) => {
      const t = mod(n, N);
      if (index === undefined) setInner(t);
      if (t !== idx) onIndexChange?.(t);
    };
    return (
      <div ref={ref} className={cn("w-full max-w-lg rounded-xl border border-border bg-card p-4", className)} {...props}>
        <div
          ref={box}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label={ariaLabel}
          className="relative h-56 overflow-hidden rounded-lg bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              go(idx + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              go(idx - 1);
            }
          }}
        >
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            onPanEnd={(_, i) => {
              if (i.offset.x < -36) go(idx + 1);
              else if (i.offset.x > 36) go(idx - 1);
            }}
          >
            {items.map((it, i) => {
              let d = i - idx;
              if (d > N / 2) d -= N;
              if (d < -N / 2) d += N;
              const a = Math.abs(d);
              return (
                <motion.button
                  key={it.title}
                  type="button"
                  tabIndex={-1}
                  aria-label={`${it.title}, ${i + 1} of ${N}`}
                  aria-current={d === 0}
                  onClick={() => go(i)}
                  initial={false}
                  animate={{
                    x: d === 0 ? 0 : Math.sign(d) * (92 + (a - 1) * 56) * u,
                    scale: (1 - a * 0.2) * u,
                    opacity: a > 2 ? 0 : a === 2 ? 0.35 : 1 - a * 0.2,
                  }}
                  transition={T}
                  style={{ zIndex: 10 - a, pointerEvents: a > 2 ? "none" : "auto" }}
                  className="absolute h-40 w-32 overflow-hidden rounded-lg border border-border bg-secondary shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&>*]:h-full [&>*]:w-full [&>*]:object-cover"
                >
                  {it.image ?? <span className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">{it.title}</span>}
                </motion.button>
              );
            })}
          </motion.div>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <button type="button" aria-label="Previous" onClick={() => go(idx - 1)} className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Chevron dir="prev" />
          </button>
          <div className="flex flex-1 flex-col items-center" aria-live="polite">
            <b className="text-sm font-semibold text-foreground">{items[idx].title}</b>
            {items[idx].sub && <span className="text-xs tabular-nums text-muted-foreground">{items[idx].sub}</span>}
            <span className="text-xs tabular-nums text-muted-foreground">
              {pad2(idx + 1)} of {pad2(N)}
            </span>
          </div>
          <button type="button" aria-label="Next" onClick={() => go(idx + 1)} className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Chevron dir="next" />
          </button>
        </div>
      </div>
    );
  }
);
LoopCarousel.displayName = "LoopCarousel";

export { LoopCarousel };
