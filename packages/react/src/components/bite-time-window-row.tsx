"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TidePhase = "rising" | "falling" | "high" | "low";
export type BiteRating = "good" | "fair" | "slow";

export interface BiteTimeWindowRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Window label, for example Dawn. */
  label: string;
  /** Start time text. */
  start: string;
  /** End time text. */
  end: string;
  /** Tide phase in this window. Supplied by the parent. */
  tide: TidePhase;
  /** Expected bite rating. Supplied by the parent. */
  rating: BiteRating;
}

const TIDE: Record<TidePhase, string> = { rising: "Rising tide", falling: "Falling tide", high: "High tide", low: "Low tide" };
const RATE: Record<BiteRating, { word: string; frame: string }> = {
  good: { word: "Good bite time", frame: "border-success" },
  fair: { word: "Fair bite time", frame: "border-warning" },
  slow: { word: "Slow bite time", frame: "border-border" },
};

/** A tide and bite time window row. The label and time range, the tide phase in words, and the bite rating in words with a frame from the success, warning or plain tokens. Times and ratings come from the parent. */
const BiteTimeWindowRow = React.forwardRef<HTMLDivElement, BiteTimeWindowRowProps>(({ label, start, end, tide, rating, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-md border-2 bg-card p-3", RATE[rating].frame, className)} {...props}>
    <div className="min-w-[8rem]"><p className="text-sm font-semibold text-foreground">{label}</p><p className="text-xs text-muted-foreground">{start} to {end}, {TIDE[tide]}</p></div>
    <p className="text-xs font-semibold text-foreground">{RATE[rating].word}</p>
  </div>
));
BiteTimeWindowRow.displayName = "BiteTimeWindowRow";

export { BiteTimeWindowRow };
