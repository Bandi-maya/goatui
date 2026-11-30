"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MealChoice {
  /** Stable id. */
  id: string;
  /** Dish name. */
  label: string;
  /** Short note, for example Vegetarian. */
  note?: string;
}

export interface MealTrayOrderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue"> {
  /** Meal name, for example Lunch. */
  meal: string;
  /** Order cut-off text, for example 10:30 am. */
  cutoff: string;
  /** Dishes to pick from. */
  choices: MealChoice[];
  /** Controlled choice id. */
  value?: string;
  /** Initial choice id when uncontrolled. */
  defaultValue?: string;
  /** Called with the chosen id. */
  onValueChange?: (id: string) => void;
}

/** A meal tray order row. The meal and cut-off, radio cards for each dish with an optional note, and a line in words saying what is ordered or that nothing is picked yet. Controlled or uncontrolled. */
const MealTrayOrderRow = React.forwardRef<HTMLDivElement, MealTrayOrderRowProps>(({ meal, cutoff, choices, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const cur = value ?? inner;
  const pick = (id: string) => { if (value === undefined) setInner(id); onValueChange?.(id); };
  const chosen = choices.find((c) => c.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{meal}</p><p className="text-xs text-muted-foreground">Order by {cutoff}</p></div>
      <div role="radiogroup" aria-label={`${meal} choices`} className="mt-2 space-y-1.5">
        {choices.map((c) => {
          const on = c.id === cur;
          return (
            <button key={c.id} type="button" role="radio" aria-checked={on} onClick={() => pick(c.id)} className={cn("flex min-h-11 w-full items-center gap-2 rounded-md border-2 px-2.5 py-1.5 text-left transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-foreground bg-muted" : "border-border hover:bg-muted")}>
              <span aria-hidden className={cn("flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-foreground", on && "bg-foreground")}>{on && <span className="h-1.5 w-1.5 rounded-full bg-background" />}</span>
              <span className="min-w-0 flex-1"><span className="block break-words text-sm font-semibold text-foreground">{c.label}</span>{c.note && <span className="block text-xs text-muted-foreground">{c.note}</span>}</span>
            </button>
          );
        })}
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{chosen ? `Ordered: ${chosen.label}` : "Nothing picked yet"}</p>
    </div>
  );
});
MealTrayOrderRow.displayName = "MealTrayOrderRow";

export { MealTrayOrderRow };
