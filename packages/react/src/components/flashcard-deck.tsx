"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface Flashcard { id: string; front: string; back: string }

export interface FlashcardDeckProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  cards: readonly Flashcard[];
  /** Called when a card is rated after flipping. */
  onRate?: (id: string, knew: boolean) => void;
}

/** Flip a card with Space or a press, then say whether you knew it. The deck steps on and counts what you knew. */
const FlashcardDeck = React.forwardRef<HTMLDivElement, FlashcardDeckProps>(({ cards, onRate, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const [i, setI] = React.useState(0);
  const [flip, setFlip] = React.useState(false);
  const [known, setKnown] = React.useState(0);
  const card = cards[i];
  const finished = i >= cards.length;
  const rate = (knew: boolean) => { if (!card) return; onRate?.(card.id, knew); if (knew) setKnown((k) => k + 1); setFlip(false); setI((n) => n + 1); };
  if (finished) return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-6 text-center", className)} {...props}>
      <p className="text-2xl font-semibold tabular-nums text-foreground">{known} of {cards.length}</p>
      <p className="text-sm text-muted-foreground">cards known</p>
      <button type="button" onClick={() => { setI(0); setKnown(0); setFlip(false); }} className="mt-4 h-10 rounded-md border border-border px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Go again</button>
    </div>
  );
  return (
    <div ref={ref} className={cn("flex flex-col gap-3", className)} {...props}>
      <p className="text-xs tabular-nums text-muted-foreground" aria-live="polite">Card {i + 1} of {cards.length}</p>
      <button type="button" aria-label={flip ? "Show question" : "Show answer"} onClick={() => setFlip((f) => !f)} className="h-44 [perspective:900px] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <motion.span className="relative block h-full w-full [transform-style:preserve-3d]" initial={false} animate={{ rotateY: flip ? 180 : 0 }} transition={reduce ? { duration: 0 } : { duration: 0.3, ease: [0.32, 0.72, 0, 1] }}>
          <span className="absolute inset-0 flex items-center justify-center rounded-md border border-border bg-card p-4 text-center text-lg text-foreground [backface-visibility:hidden]">{card.front}</span>
          <span aria-hidden={!flip} className="absolute inset-0 flex items-center justify-center rounded-md border border-border bg-muted p-4 text-center text-lg text-foreground [backface-visibility:hidden] [transform:rotateY(180deg)]">{card.back}</span>
        </motion.span>
      </button>
      <div className="flex gap-2">
        <button type="button" disabled={!flip} onClick={() => rate(false)} className="h-10 flex-1 rounded-md border border-border text-sm text-foreground transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">Again</button>
        <button type="button" disabled={!flip} onClick={() => rate(true)} className="h-10 flex-1 rounded-md bg-primary text-sm font-medium text-primary-foreground transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">Knew it</button>
      </div>
    </div>
  );
});
FlashcardDeck.displayName = "FlashcardDeck";

export { FlashcardDeck };
