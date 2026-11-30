"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TripSplitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** What is being split, for example Boat hire. */
  item: string;
  /** Total cost. */
  total: number;
  /** Currency symbol. */
  currency?: string;
  /** Names of the people sharing the cost. */
  people: string[];
}

/** A trip companions split row. The item and total, the names, and an equal share in words (Each pays 18.00). Display only, nothing is charged or sent. */
const TripSplitRow = React.forwardRef<HTMLDivElement, TripSplitRowProps>(({ item, total, currency = "", people, className, ...props }, ref) => {
  const each = people.length > 0 ? (total / people.length).toFixed(2) : null;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{item}</p><p className="text-sm font-semibold text-foreground">{currency}{total.toFixed(2)}</p></div>
      <p className="text-xs text-muted-foreground">{people.length} {people.length === 1 ? "person" : "people"}: {people.join(", ")}</p>
      {each !== null && <p className="mt-0.5 text-xs font-semibold text-foreground">Each pays {currency}{each}</p>}
    </div>
  );
});
TripSplitRow.displayName = "TripSplitRow";

export { TripSplitRow };
