"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { motion, useReducedMotion } from "framer-motion";

export interface FlipCard { id: string; front: string; back: string }
export interface FlipCardProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  cards: readonly FlipCard[];
  /** Index of the card shown. */
  index?: number;
  onIndexChange?: (index: number) => void;
}

/** A big flip card for children with a dot progress row and large previous and next buttons. Flips with a press or Space. */
const FlipCardProgress = React.forwardRef<HTMLDivElement, FlipCardProgressProps>(({ cards, index, onIndexChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(0), [flip, setFlip] = React.useState(false), reduce = useReducedMotion();
  const i = index ?? inner, c = cards[i];
  const go = (n: number) => { const t = Math.min(Math.max(n, 0), cards.length - 1); setFlip(false); setInner(t); onIndexChange?.(t); };
  if (!c) return <div ref={ref} className={className} {...props} />;
  return (
    <div ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
      <button type="button" aria-label={flip ? "Show the word" : "Show the answer"} onClick={() => setFlip((f) => !f)} className="block h-48 w-full rounded-md [perspective:900px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <motion.div className="relative h-full w-full [transform-style:preserve-3d]" animate={{ rotateY: flip ? 180 : 0 }} transition={{ duration: reduce ? 0 : 0.26, ease: [0.32, 0.72, 0, 1] }}>
          <span className="absolute inset-0 flex items-center justify-center rounded-md border-2 border-foreground bg-card p-4 text-center text-3xl font-semibold text-foreground [backface-visibility:hidden]">{c.front}</span>
          <span className="absolute inset-0 flex items-center justify-center rounded-md border-2 border-foreground bg-muted p-4 text-center text-2xl text-foreground [backface-visibility:hidden] [transform:rotateY(180deg)]">{c.back}</span>
        </motion.div>
      </button>
      <div className="mt-3 flex items-center justify-between gap-3">
        <button type="button" aria-label="Previous card" disabled={i === 0} onClick={() => go(i - 1)} className="flex h-12 w-12 items-center justify-center rounded-md border border-border text-xl text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30">‹</button>
        <ol aria-label={`Card ${i + 1} of ${cards.length}`} className="flex flex-1 flex-wrap justify-center gap-1.5">{cards.map((k, j) => <li key={k.id} aria-hidden className={cn("h-2.5 w-2.5 rounded-full", j === i ? "bg-foreground" : j < i ? "bg-primary" : "bg-muted")} />)}</ol>
        <button type="button" aria-label="Next card" disabled={i === cards.length - 1} onClick={() => go(i + 1)} className="flex h-12 w-12 items-center justify-center rounded-md bg-primary text-xl text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30">›</button>
      </div>
    </div>
  );
});
FlipCardProgress.displayName = "FlipCardProgress";

export { FlipCardProgress };
