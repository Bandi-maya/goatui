"use client";

import * as React from "react";
import { MarqueeTrack } from "../lib/marquee";
import { cn } from "../lib/utils";

export interface WordCardItem {
  word: string;
  /** Part of speech, e.g. "noun". */
  pos?: string;
  gloss: string;
}

export interface WordOfDayMarqueeProps extends React.HTMLAttributes<HTMLElement> {
  words: readonly WordCardItem[];
  /** Scroll speed in px/s. Default 50. */
  speed?: number;
  "aria-label": string;
}

/** Dictionary cards drifting by; hovering holds the track. */
const WordOfDayMarquee = React.forwardRef<HTMLElement, WordOfDayMarqueeProps>(
  ({ words, speed = 50, className, "aria-label": ariaLabel, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full max-w-3xl select-none", className)} {...props}>
      <MarqueeTrack speed={speed} fade>
        {words.map((w) => (
          <span key={w.word} className="mx-2 flex w-56 shrink-0 flex-col rounded-md border border-border bg-card p-3 shadow-sm sm:mx-2.5">
            <span className="flex items-baseline gap-2">
              <span className="text-sm font-bold text-foreground">{w.word}</span>
              {w.pos && <span className="font-mono text-[9px] italic text-primary">{w.pos}</span>}
            </span>
            <span className="mt-1 text-[11px] leading-snug text-muted-foreground">{w.gloss}</span>
          </span>
        ))}
      </MarqueeTrack>
    </section>
  )
);
WordOfDayMarquee.displayName = "WordOfDayMarquee";

export { WordOfDayMarquee };
