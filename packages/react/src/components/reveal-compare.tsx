"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface RevealCompareProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Layer shown on the left of the handle. */
  before: React.ReactNode;
  /** Layer revealed as the handle moves right. */
  after: React.ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  /** Handle position 0..100. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  "aria-label": string;
}

/** Before/after wipe: drag the handle to reveal the after layer; on mount it settles to the middle on a spring. */
const RevealCompare = React.forwardRef<HTMLDivElement, RevealCompareProps>(
  ({ before, after, beforeLabel = "Before", afterLabel = "After", value, defaultValue = 6, onValueChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultValue);
    const t = clamp(value ?? inner, 0, 100);
    const [active, setActive] = React.useState(false);
    const track = React.useRef<HTMLDivElement>(null);
    const spring = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 200, damping: 22 } as const);
    const set = (n: number) => {
      const next = clamp(Math.round(n), 0, 100);
      if (next === t) return;
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    React.useEffect(() => {
      if (value !== undefined) return;
      const id = setTimeout(() => setInner(50), reduce ? 0 : 350);
      return () => clearTimeout(id);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [reduce]);
    const fromX = (x: number) => {
      const r = track.current?.getBoundingClientRect();
      if (!r || r.width === 0) return;
      set(clamp(((x - r.left) / r.width) * 100, 0, 100));
    };
    return (
      <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
        <div
          ref={track}
          role="slider"
          tabIndex={0}
          aria-label={ariaLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={t}
          aria-valuetext={`${t} percent ${afterLabel.toLowerCase()}`}
          className="relative aspect-[16/10] w-full touch-none select-none overflow-hidden rounded-xl border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onPointerDown={(e) => {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            setActive(true);
            fromX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (e.buttons) fromX(e.clientX);
          }}
          onPointerUp={() => setActive(false)}
          onPointerCancel={() => setActive(false)}
          onKeyDown={(e) => {
            const map: Record<string, number> = { ArrowRight: t + 2, ArrowUp: t + 2, ArrowLeft: t - 2, ArrowDown: t - 2, Home: 0, End: 100 };
            if (!(e.key in map)) return;
            e.preventDefault();
            set(map[e.key]);
          }}
        >
          <div className="absolute inset-0 [&>*]:h-full [&>*]:w-full [&>*]:object-cover">{after}</div>
          <motion.div className="absolute inset-0 [&>*]:h-full [&>*]:w-full [&>*]:object-cover" initial={false} animate={{ clipPath: `inset(0 ${100 - t}% 0 0)` }} transition={spring}>
            {before}
          </motion.div>
          <span className="absolute left-2 top-2 rounded-md bg-background/80 px-1.5 py-0.5 text-[11px] font-semibold text-foreground backdrop-blur">{beforeLabel}</span>
          <span className="absolute right-2 top-2 rounded-md bg-background/80 px-1.5 py-0.5 text-[11px] font-semibold text-foreground backdrop-blur">{afterLabel}</span>
          <motion.div className="absolute top-0 h-full w-[2px] bg-background shadow" initial={false} animate={{ left: `${t}%` }} transition={spring} aria-hidden="true">
            <motion.span
              className="absolute left-1/2 top-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-md"
              animate={{ scale: active ? 1.14 : 1 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 22, mass: 0.7 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="-ml-2">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </motion.span>
          </motion.div>
        </div>
      </div>
    );
  }
);
RevealCompare.displayName = "RevealCompare";

export { RevealCompare };
