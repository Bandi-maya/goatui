"use client";

import * as React from "react";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

const mod = (n: number, m: number) => ((n % m) + m) % m;
const pad2 = (n: number) => String(n).padStart(2, "0");

export interface StoryProgressItem {
  title: string;
  sub?: string;
  image?: React.ReactNode;
}

export interface StoryProgressProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: readonly StoryProgressItem[];
  /** Milliseconds each slide stays on screen. Default 6000. */
  duration?: number;
  /** Advance automatically. Default true. */
  autoPlay?: boolean;
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  "aria-label": string;
}

/** Story-style slides that advance on a timer; hold to pause, tap the left third to go back. */
const StoryProgress = React.forwardRef<HTMLDivElement, StoryProgressProps>(
  ({ items, duration = 6000, autoPlay = true, index, defaultIndex = 0, onIndexChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const N = items.length;
    const [inner, setInner] = React.useState(defaultIndex);
    const idx = index ?? inner;
    const [paused, setPaused] = React.useState(!!reduce || !autoPlay);
    const [held, setHeld] = React.useState(false);
    const p = useMotionValue(0);
    const downAt = React.useRef(0);
    const stopped = paused || held;
    const go = React.useCallback(
      (n: number) => {
        p.set(0);
        const t = mod(n, N);
        if (index === undefined) setInner(t);
        onIndexChange?.(t);
      },
      [N, index, onIndexChange, p]
    );
    const next = React.useCallback(() => go(idx + 1), [go, idx]);
    React.useEffect(() => {
      if (stopped || N < 2) return;
      const c = animate(p, 1, { duration: (duration / 1000) * (1 - p.get()), ease: "linear", onComplete: next });
      return () => c.stop();
    }, [stopped, idx, p, next, duration, N]);
    const cur = items[idx];
    return (
      <div
        ref={ref}
        className={cn("w-full max-w-sm", className)}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(idx + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(idx - 1);
          } else if (e.key === " ") {
            e.preventDefault();
            setPaused((v) => !v);
          }
        }}
        {...props}
      >
        <div
          className="relative h-80 overflow-hidden rounded-xl border border-border bg-card"
          onPointerDown={(e) => {
            downAt.current = performance.now();
            setHeld(true);
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerUp={(e) => {
            setHeld(false);
            if (performance.now() - downAt.current < 220) {
              const r = e.currentTarget.getBoundingClientRect();
              go(e.clientX - r.left < r.width * 0.35 ? idx - 1 : idx + 1);
            }
          }}
          onPointerCancel={() => setHeld(false)}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={idx}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.45 }}
            >
              <motion.div
                className="absolute inset-0 bg-secondary [&>*]:h-full [&>*]:w-full [&>*]:object-cover"
                initial={{ scale: 1 }}
                animate={{ scale: reduce ? 1 : 1.12 }}
                transition={{ duration: duration / 1000 + 1.2, ease: "linear" }}
                aria-hidden="true"
              >
                {cur.image}
              </motion.div>
              <motion.div
                className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-4 pt-10 bg-black/30"
                initial={{ y: reduce ? 0 : 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 26, delay: 0.12 }}
              >
                <span className="text-xs tabular-nums text-white/70">{pad2(idx + 1)}</span>
                <b className="text-lg font-bold text-white">{cur.title}</b>
                {cur.sub && <em className="text-sm not-italic text-white/80">{cur.sub}</em>}
              </motion.div>
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-3 top-3 flex gap-1.5" aria-hidden="true">
            {items.map((s, i) => (
              <span key={s.title} className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
                {i < idx ? (
                  <i className="block h-full w-full bg-white" />
                ) : i === idx ? (
                  <motion.i className="block h-full w-full origin-left bg-white" style={{ scaleX: p }} />
                ) : null}
              </span>
            ))}
          </div>
          <button
            type="button"
            aria-label={paused ? "Play stories" : "Pause stories"}
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            onClick={() => setPaused((v) => !v)}
            className="absolute right-3 top-7 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {paused ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
            )}
          </button>
        </div>
      </div>
    );
  }
);
StoryProgress.displayName = "StoryProgress";

export { StoryProgress };
