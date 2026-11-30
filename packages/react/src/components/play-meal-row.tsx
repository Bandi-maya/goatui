"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PlayAmount = "all" | "some" | "none" | "later";

export interface PlayMeal {
  id: string;
  /** Meal as written, for example Lunch. */
  label: string;
  /** How much was eaten, or later when not yet served. */
  amount: PlayAmount;
  /** Note as written, for example Pasta and peas. */
  note?: string;
}

export interface PlayMealRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Meals of the day. */
  meals: PlayMeal[];
}

const WORD: Record<PlayAmount, string> = { all: "Ate all", some: "Ate some", none: "Ate none", later: "Not served yet" };
const FILL: Record<PlayAmount, string> = { all: "100%", some: "50%", none: "0%", later: "0%" };

/** A meals row. Each meal with a small plate bar filled in full, half or not at all, and the amount in words (Ate all, Ate some, Ate none, Not served yet) with a dashed outline while it is still to come. A line counts the meals eaten (2 of 3 meals eaten). Entries come from staff as props. */
const PlayMealRow = React.forwardRef<HTMLDivElement, PlayMealRowProps>(({ meals, className, ...props }, ref) => {
  const eaten = meals.filter((m) => m.amount === "all" || m.amount === "some").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {meals.map((m) => (
          <li key={m.id} className={cn("rounded-md border-2 px-2 py-1", m.amount === "later" ? "border-dashed border-border" : "border-border")}>
            <div className="flex items-center justify-between gap-2 text-xs text-foreground"><span className="text-sm font-semibold">{m.label}</span><span className="inline-flex items-center gap-1 font-semibold">{m.amount === "all" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : m.amount === "none" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{WORD[m.amount]}</span></div>
            <div aria-hidden className="mt-1 h-2 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: FILL[m.amount] }} /></div>
            {m.note && <p className="mt-0.5 text-xs text-muted-foreground">{m.note}</p>}
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{eaten} of {meals.length} meals eaten</p>
    </div>
  );
});
PlayMealRow.displayName = "PlayMealRow";

export { PlayMealRow };
