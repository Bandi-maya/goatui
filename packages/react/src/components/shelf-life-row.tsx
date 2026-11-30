"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShelfLifeRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onChange"> {
  item: string;
  /** Days left. Zero is the last day, negative is past it. */
  daysLeft: number;
  /** Shelf life in days when it was bought, for the bar. */
  totalDays: number;
  qty?: string;
  onUseFirst?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A pantry item and how much shelf life it has left, drawn as a row of day cells that empty from the right. The words say Use today, Use soon, Fine for N days or Past date, with a mark for the urgent ones, and a Use first button offers to put it in a meal. */
const ShelfLifeRow = React.forwardRef<HTMLLIElement, ShelfLifeRowProps>(({ item, daysLeft, totalDays, qty, onUseFirst, className, ...props }, ref) => {
  const past = daysLeft < 0, cells = Math.min(Math.max(totalDays, 1), 14), filled = past ? 0 : Math.min(cells, Math.round((Math.max(daysLeft, 0) / Math.max(totalDays, 1)) * cells) + (daysLeft > 0 ? 0 : 0));
  const word = past ? "Past date" : daysLeft === 0 ? "Use today" : daysLeft <= 2 ? "Use soon" : `Fine for ${daysLeft} days`, urgent = past || daysLeft <= 2;
  return (
    <li ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border bg-card p-3", urgent ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2"><p className="min-w-0 break-words text-sm font-semibold text-foreground">{item}{qty && <span className="ml-2 text-xs font-normal text-muted-foreground">{qty}</span>}</p></div>
        <div role="img" aria-label={`${past ? "Past date" : `${daysLeft} days left of ${totalDays}`}`} className="mt-1.5 flex gap-0.5">{Array.from({ length: cells }, (_, i) => <span key={i} className={cn("h-2 flex-1 rounded-sm border border-foreground", i < filled ? "bg-foreground" : "bg-transparent")} />)}</div>
        <p className="mt-1 text-xs font-semibold text-foreground">{urgent && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>}{word}</p>
      </div>
      {onUseFirst && !past && <button type="button" aria-label={`Use ${item} first`} onClick={onUseFirst} className={cn("min-h-10 shrink-0 rounded-md border-2 border-foreground px-2.5 text-sm font-semibold text-foreground", focus)}>Use first</button>}
    </li>
  );
});
ShelfLifeRow.displayName = "ShelfLifeRow";

export { ShelfLifeRow };
