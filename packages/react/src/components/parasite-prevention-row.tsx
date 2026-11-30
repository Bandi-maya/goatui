"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ParasitePreventionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  product?: string;
  protectsAgainst?: string;
  lastApplied?: string;
  nextDue?: string;
  overdue?: boolean;
}

/** Parasite prevention row: flea, tick and wormer product with next-due state. */
export const ParasitePreventionRow = React.forwardRef<HTMLDivElement, ParasitePreventionRowProps>(function ParasitePreventionRow(
  {
    className,
    product = "Bravecto chew",
    protectsAgainst = "Fleas and ticks",
    lastApplied = "2 Oct",
    nextDue = "2 Jan",
    overdue = false,
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{product}</p>
        <p className="break-words text-xs text-muted-foreground">{protectsAgainst} · last applied {lastApplied}</p>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium tabular-nums", overdue ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success")}>
        {overdue ? `Overdue since ${nextDue}` : `Due ${nextDue}`}
      </span>
    </div>
  );
});
