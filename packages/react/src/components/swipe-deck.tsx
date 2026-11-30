"use client";

import * as React from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { cn } from "../lib/utils";

const mod = (n: number, m: number) => ((n % m) + m) % m;

export interface SwipeDeckItem {
  title: string;
  sub?: string;
  meta?: string;
  image?: React.ReactNode;
}

export interface SwipeDeckProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: readonly SwipeDeckItem[];
  /** Called with the item and direction (1 = save/right, -1 = skip/left) when the top card leaves. */
  onFling?: (item: SwipeDeckItem, direction: 1 | -1, count: number) => void;
  saveLabel?: string;
  skipLabel?: string;
  "aria-label": string;
}

function DeckCard({ item, depth, reduce, onFlingCard, saveLabel, skipLabel }: { item: SwipeDeckItem; depth: number; reduce: boolean | null; onFlingCard: (d: 1 | -1) => void; saveLabel: string; skipLabel: string }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-12, 0, 12]);
  const save = useTransform(x, [20, 110], [0, 1]);
  const skip = useTransform(x, [-110, -20], [1, 0]);
  return (
    <motion.article
      className="absolute inset-x-0 top-0 overflow-hidden rounded-xl border border-border bg-card shadow-md"
      style={{ x: depth === 0 ? x : 0, rotate: depth === 0 ? rotate : 0, zIndex: 10 - depth }}
      initial={{ scale: 1 - (depth + 1) * 0.05, y: (depth + 1) * 14, opacity: 0 }}
      animate={{ scale: 1 - depth * 0.05, y: depth * 14, opacity: 1 - depth * 0.18 }}
      exit="out"
      variants={{
        out: (d: number) => ({ x: d * 420, rotate: d * 16, opacity: 0, transition: reduce ? { duration: 0.12 } : { duration: 0.32, ease: [0.3, 0.7, 0.3, 1] as const } }),
      }}
      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 26, mass: 0.9 }}
      drag={depth === 0 ? "x" : false}
      dragSnapToOrigin
      dragElastic={0.9}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > 110 || Math.abs(info.velocity.x) > 600) onFlingCard(info.offset.x > 0 ? 1 : -1);
      }}
      aria-hidden={depth !== 0}
    >
      <div className="aspect-[16/9] w-full bg-secondary [&>*]:h-full [&>*]:w-full [&>*]:object-cover">{item.image}</div>
      <div className="p-3">
        <b className="block text-sm font-semibold text-foreground">{item.title}</b>
        <span className="text-xs tabular-nums text-muted-foreground">{[item.sub, item.meta].filter(Boolean).join(" · ")}</span>
      </div>
      {depth === 0 && (
        <>
          <motion.span className="absolute left-3 top-3 rounded-md border-2 border-primary px-2 py-0.5 text-sm font-bold uppercase tracking-wide text-primary" style={{ opacity: save }}>
            {saveLabel}
          </motion.span>
          <motion.span className="absolute right-3 top-3 rounded-md border-2 border-destructive px-2 py-0.5 text-sm font-bold uppercase tracking-wide text-destructive" style={{ opacity: skip }}>
            {skipLabel}
          </motion.span>
        </>
      )}
    </motion.article>
  );
}

/** Swipe deck: fling the top card right to save or left to skip; the stack below rises into place. */
const SwipeDeck = React.forwardRef<HTMLDivElement, SwipeDeckProps>(
  ({ items, onFling, saveLabel = "Save", skipLabel = "Skip", className, "aria-label": ariaLabel, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [n, setN] = React.useState(0);
    const [saved, setSaved] = React.useState(0);
    const dir = React.useRef(1);
    const fling = (d: 1 | -1) => {
      dir.current = d;
      if (d === 1) setSaved((s) => s + 1);
      onFling?.(items[mod(n, items.length)], d, n);
      setN((v) => v + 1);
    };
    return (
      <div
        ref={ref}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${ariaLabel}. Right arrow saves, left arrow skips.`}
        className={cn("w-full max-w-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            fling(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            fling(-1);
          }
        }}
        {...props}
      >
        <div className="relative h-64">
          <AnimatePresence custom={dir.current}>
            {[2, 1, 0].map((depth) => (
              <DeckCard key={n + depth} item={items[mod(n + depth, items.length)]} depth={depth} reduce={reduce} onFlingCard={fling} saveLabel={saveLabel} skipLabel={skipLabel} />
            ))}
          </AnimatePresence>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            aria-label={skipLabel}
            onClick={() => fling(-1)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          </button>
          <span className="text-xs tabular-nums text-muted-foreground" aria-live="polite">
            {saved} saved
          </span>
          <button
            type="button"
            aria-label={saveLabel}
            onClick={() => fling(1)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-primary bg-primary text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
          </button>
        </div>
      </div>
    );
  }
);
SwipeDeck.displayName = "SwipeDeck";

export { SwipeDeck };
