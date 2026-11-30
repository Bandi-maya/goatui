"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TripMoodRatingRowProps extends Base {
  /** What is rated, for example "Day 3". */
  subject: string;
  /** 1 to 5, or 0 for not rated. */
  value: number;
  onValueChange: (value: number) => void;
}

const MOODS = ["Rough", "Meh", "Fine", "Good", "Great"];

/** Five mood buttons for a day or trip. The picked mood is written as a word. */
export const TripMoodRatingRow = React.forwardRef<HTMLDivElement, TripMoodRatingRowProps>(({ subject, value, onValueChange, className, label, ...props }, ref) => (
  <div ref={ref} role="radiogroup" aria-label={label ?? `${subject} mood`} className={cn("box-border flex w-full max-w-lg flex-wrap items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <span className="min-w-[5rem] flex-1 truncate text-sm font-semibold text-foreground">{subject}</span>
    <div className="flex shrink-0 items-center gap-2">{MOODS.map((m, i) => (
      <button key={m} type="button" role="radio" aria-checked={value === i + 1} aria-label={m} title={m} onClick={() => onValueChange(i + 1)} className={cn("grid h-8 w-8 shrink-0 appearance-none place-items-center rounded-full border p-0 text-xs font-bold tabular-nums transition-transform active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", value === i + 1 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:bg-muted")}>{i + 1}</button>
    ))}
    <span className="w-14 shrink-0 text-right text-xs font-semibold text-foreground">{value >= 1 && value <= 5 ? MOODS[value - 1] : "Not rated"}</span></div>
  </div>
));
TripMoodRatingRow.displayName = "TripMoodRatingRow";
