"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ProducelineCrateRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Crates still on the stall. */
  left: number;
  /** Crates the stall started with. */
  total: number;
  /** Crates at or under which the stall marks stock as low. */
  lowAt: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A crate stack row. One block per crate, filled while on the stall and dashed once sold, and a line in words (3 of 12 crates left, low at 4, or 8 of 12 crates left). The frame turns to the warning token at or under the low mark. Counts are props from the stall, nothing is ordered. */
const ProducelineCrateRow = React.forwardRef<HTMLDivElement, ProducelineCrateRowProps>(({ left, total, lowAt, className, ...props }, ref) => {
  const l = Math.min(Math.max(left, 0), total);
  const low = l <= lowAt;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[low ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: total }, (_, i) => (<span key={i} className={cn("h-5 w-7 rounded-md border-2 border-foreground", i < l ? "bg-foreground" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{low ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{low ? `${l} of ${plural(total, "crate")} left, low at ${lowAt}` : `${l} of ${plural(total, "crate")} left`}</p>
    </div>
  );
});
ProducelineCrateRow.displayName = "ProducelineCrateRow";

export { ProducelineCrateRow };
