"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TollhouseClosuresRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Listed closures, soonest first. */
  closures: TollhouseClosure[];
}

export interface TollhouseClosure {
  id: string;
  /** Reason as written, such as Repairs. */
  label: string;
  /** Day as written, such as 3 May. */
  day: string;
}

/** A closures row. A date block for each listed closure with the reason under it, the first one solid, and a line in words (Closures 2 listed, next Repairs 3 May). Dates are props from the booth, display only, nothing is advised. */
const TollhouseClosuresRow = React.forwardRef<HTMLDivElement, TollhouseClosuresRowProps>(({ closures, className, ...props }, ref) => {
  const next = closures[0];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-2 text-xs font-bold">{closures.map((c, i) => (<li key={c.id} className="flex min-w-0 flex-1 flex-col items-stretch"><span className={cn("rounded-t-md border-2 border-foreground px-1 py-1 text-center tabular-nums", i === 0 ? "bg-foreground text-background" : "bg-card text-foreground")}>{c.day}</span><span className="truncate rounded-b-md border-2 border-t-0 border-foreground bg-card px-1 py-1 text-center text-foreground">{c.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{!next ? "Closures none listed" : `Closures ${closures.length} listed, next ${next.label} ${next.day}`}</p>
    </div>
  );
});
TollhouseClosuresRow.displayName = "TollhouseClosuresRow";

export { TollhouseClosuresRow };
