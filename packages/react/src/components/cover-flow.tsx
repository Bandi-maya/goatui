"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { cn } from "../lib/utils";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export interface CoverFlowItem {
  title: string;
  sub?: string;
  meta?: string;
  image?: React.ReactNode;
}

export interface CoverFlowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items: readonly CoverFlowItem[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  "aria-label": string;
}

/** Cover flow: neighbours pivot on the Y axis in real perspective; swipe, arrow keys or tap a cover. */
const CoverFlow = React.forwardRef<HTMLDivElement, CoverFlowProps>(
  ({ items, index, defaultIndex = 0, onIndexChange, className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [inner, setInner] = React.useState(defaultIndex);
    const idx = clamp(index ?? inner, 0, items.length - 1);
    const [u, setU] = React.useState(1);
    const cf = React.useRef<HTMLDivElement>(null);
    const T = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 240, damping: 26, mass: 0.9 } as const);
    const setIdx = (n: number) => {
      const next = clamp(n, 0, items.length - 1);
      if (index === undefined) setInner(next);
      if (next !== idx) onIndexChange?.(next);
    };
    React.useLayoutEffect(() => {
      const el = cf.current;
      if (!el) return;
      const fit = () => setU(clamp(el.clientWidth / 340, 0.6, 1));
      fit();
      const ro = new ResizeObserver(fit);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);
    const cur = items[idx];
    return (
      <div ref={ref} className={cn("w-full max-w-lg", className)} {...props}>
        <motion.div
          ref={cf}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label={ariaLabel}
          className="relative flex h-44 items-center justify-center [perspective:900px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
          onPanEnd={(_, i: PanInfo) => {
            if (i.offset.x < -40 || i.velocity.x < -400) setIdx(idx + 1);
            else if (i.offset.x > 40 || i.velocity.x > 400) setIdx(idx - 1);
          }}
        >
          {items.map((pl, i) => {
            const d = i - idx;
            const a = Math.abs(d);
            return (
              <motion.button
                key={pl.title}
                type="button"
                tabIndex={-1}
                aria-label={`${pl.title}, ${i + 1} of ${items.length}`}
                aria-current={d === 0}
                onClick={() => setIdx(i)}
                className="absolute h-36 w-28 overflow-hidden rounded-lg border border-border bg-secondary shadow-md [&>*]:h-full [&>*]:w-full [&>*]:object-cover"
                initial={false}
                animate={{
                  x: (d * 32 + Math.sign(d) * (a > 0 ? 48 : 0)) * u,
                  rotateY: -clamp(d, -1, 1) * 54,
                  scale: (d === 0 ? 1 : 0.84) * u,
                  opacity: a > 2 ? 0 : 1,
                  filter: `brightness(${d === 0 ? 1 : 0.72})`,
                }}
                transition={T}
                style={{ zIndex: 10 - a, transformStyle: "preserve-3d" }}
              >
                {pl.image ?? <span className="flex h-full w-full items-center justify-center text-xs font-semibold text-muted-foreground">{pl.title}</span>}
              </motion.button>
            );
          })}
        </motion.div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={idx}
            className="mt-2 text-center"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            aria-live="polite"
          >
            <b className="block text-sm font-semibold text-foreground">{cur.title}</b>
            <span className="text-xs tabular-nums text-muted-foreground">
              {[cur.sub, cur.meta].filter(Boolean).join(" · ")}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }
);
CoverFlow.displayName = "CoverFlow";

export { CoverFlow };
