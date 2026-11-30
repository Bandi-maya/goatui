"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface FlashcardFlipCardProps extends Omit<React.HTMLAttributes<HTMLButtonElement>, "onChange" | "defaultValue"> {
  front?: string;
  frontHint?: string;
  back?: string;
  backHint?: string;
  flipped?: boolean;
  defaultFlipped?: boolean;
  onFlippedChange?: (flipped: boolean) => void;
}

/** Flashcard flip card: tap to flip between front and back. */
export const FlashcardFlipCard = React.forwardRef<HTMLButtonElement, FlashcardFlipCardProps>(function FlashcardFlipCard(
  { className, front = "el gato", frontHint = "Spanish - noun", back = "the cat", backHint = "English", flipped, defaultFlipped = false, onFlippedChange, ...props }, ref
) {
  const [isFlipped, setFlipped] = useControllable<boolean | undefined>(flipped, defaultFlipped, (v) => v !== undefined && onFlippedChange?.(v));
  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={isFlipped}
      aria-label={isFlipped ? `Back: ${back}. Press to see front` : `Front: ${front}. Press to see back`}
      onClick={() => setFlipped(!isFlipped)}
      className={cn(
        "w-full max-w-xs rounded-xl border border-border bg-card p-6 text-center transition-transform duration-200 ease-out motion-reduce:transition-none",
        FOCUS_RING, className
      )}
      {...props}
    >
      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{isFlipped ? backHint : frontHint}</p>
      <p className="mt-2 break-words text-2xl font-semibold text-foreground">{isFlipped ? back : front}</p>
      <p className="mt-3 text-[10px] text-muted-foreground">{isFlipped ? "Tap to see the front" : "Tap to flip"}</p>
    </button>
  );
});
