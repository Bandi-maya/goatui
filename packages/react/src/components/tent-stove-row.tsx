"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TentStoveRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Grams of gas left in the canister. */
  gramsLeft: number;
  /** Grams in a full canister. */
  fullGrams: number;
  /** Grams the shop lists for one boil. */
  gramsPerBoil: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A gas canister row. A bar for the gas left against a full canister and the state in words (230 g left, about 5 boils at 40 g each, or Canister empty). The frame turns to the warning token below one boil. Weights and the boil figure are props from the shop, nothing is advised. */
const TentStoveRow = React.forwardRef<HTMLDivElement, TentStoveRowProps>(({ gramsLeft, fullGrams, gramsPerBoil, className, ...props }, ref) => {
  const empty = gramsLeft <= 0;
  const boils = gramsPerBoil > 0 ? Math.floor(gramsLeft / gramsPerBoil) : 0;
  const low = !empty && boils < 1;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[empty ? "destructive" : low ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Gas left" aria-valuemin={0} aria-valuemax={fullGrams} aria-valuenow={Math.max(0, Math.min(gramsLeft, fullGrams))} className="h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${fullGrams > 0 ? Math.max(0, Math.min(100, (gramsLeft / fullGrams) * 100)) : 0}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{empty || low ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{empty ? "Canister empty" : low ? `${gramsLeft} g left, under 1 boil at ${gramsPerBoil} g each` : `${gramsLeft} g left, about ${plural(boils, "boil")} at ${gramsPerBoil} g each`}</p>
    </div>
  );
});
TentStoveRow.displayName = "TentStoveRow";

export { TentStoveRow };
