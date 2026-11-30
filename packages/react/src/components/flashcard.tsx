"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FlashcardFlipProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  front: string;
  back: string;
  /** Small category line on the front, e.g. "Anatomy". */
  tag?: string;
  flipped?: boolean;
  defaultFlipped?: boolean;
  onFlippedChange?: (flipped: boolean) => void;
}

/** Flashcard: tap or Enter/Space to flip between prompt and answer. */
const FlashcardFlip = React.forwardRef<HTMLElement, FlashcardFlipProps>(
  ({ className, "aria-label": ariaLabel, front, back, tag, flipped, defaultFlipped = false, onFlippedChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultFlipped);
    const shown = flipped ?? inner;
    const flip = () => {
      if (flipped === undefined) setInner(!shown);
      onFlippedChange?.(!shown);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-sm px-4 py-10 sm:px-6">
          <button
            type="button"
            aria-pressed={shown}
            aria-label={`${ariaLabel}, showing ${shown ? "answer" : "prompt"}, activate to flip`}
            onClick={flip}
            className="block w-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            style={{ perspective: "800px" }}
          >
            <span
              className="relative block h-48 w-full transition-transform duration-300 motion-reduce:transition-none"
              style={{ transformStyle: "preserve-3d", transform: shown ? "rotateY(180deg)" : "none" }}
            >
              <span
                className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-card p-6 text-center"
                style={{ backfaceVisibility: "hidden" }}
              >
                {tag && <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{tag}</span>}
                <span className="text-lg font-semibold tracking-tight text-foreground">{front}</span>
                <span className="text-xs text-muted-foreground">Tap to reveal</span>
              </span>
              <span
                className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-primary/10 p-6 text-center"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                <span className="text-[10px] font-semibold uppercase tracking-widest text-primary">Answer</span>
                <span className="text-base font-medium text-foreground">{back}</span>
              </span>
            </span>
          </button>
        </div>
      </section>
    );
  }
);
FlashcardFlip.displayName = "FlashcardFlip";

export { FlashcardFlip };
