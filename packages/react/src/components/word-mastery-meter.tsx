"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WordMasteryMeterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  word: string;
  /** Mastery level 0 to 5. */
  level: 0 | 1 | 2 | 3 | 4 | 5;
  /** Next review text, for example in 3 days. */
  next?: string;
}

const NAMES = ["New", "Seen", "Learning", "Familiar", "Strong", "Mastered"];

/** A word mastery bar. Five segments fill with the level, the level is named in words (New to Mastered), and the next review is written. Segments are marked with their number, so the level reads without colour. */
const WordMasteryMeter = React.forwardRef<HTMLDivElement, WordMasteryMeterProps>(({ word, level, next, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3", className)} {...props}>
    <div className="flex items-baseline justify-between gap-2"><p className="text-sm font-semibold text-foreground">{word}</p><p className="text-xs font-semibold text-foreground">{NAMES[level]}, level {level}</p></div>
    <div role="meter" aria-label={`${word} mastery`} aria-valuemin={0} aria-valuemax={5} aria-valuenow={level} aria-valuetext={NAMES[level]} className="mt-2 grid grid-cols-5 gap-1">{[1, 2, 3, 4, 5].map((n) => <span key={n} aria-hidden className={cn("flex h-5 items-center justify-center rounded-sm border-2 border-foreground text-[10px] font-semibold transition-colors duration-200 motion-reduce:transition-none", n <= level ? "bg-foreground text-background" : "border-dashed text-muted-foreground")}>{n}</span>)}</div>
    {next && <p className="mt-1 text-xs text-muted-foreground">Next review {next}</p>}
  </div>
));
WordMasteryMeter.displayName = "WordMasteryMeter";

export { WordMasteryMeter };
