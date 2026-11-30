"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PestcontrolMonthsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Visits done in each month, twelve values starting from the first month. */
  visits: number[];
}

const LETTERS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

/** A contract months row. Twelve tiles with the month letter, solid with the visit count when a visit was done and an outline when not, and a line in words (Months 5 visits across 4 of 12). Counts are props from the desk, nothing is advised. */
const PestcontrolMonthsRow = React.forwardRef<HTMLDivElement, PestcontrolMonthsRowProps>(({ visits, className, ...props }, ref) => {
  const total = visits.slice(0, 12).reduce((a, v) => a + v, 0);
  const active = visits.slice(0, 12).filter((v) => v > 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">{LETTERS.map((m, i) => (<li key={i} className={cn("flex h-9 flex-col items-center justify-center rounded-md border-2 border-foreground text-xs font-bold tabular-nums", (visits[i] ?? 0) > 0 ? "bg-foreground text-background" : "bg-card text-foreground")}><span>{m}</span><span>{visits[i] ?? 0}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Months ${total} ${total === 1 ? "visit" : "visits"} across ${active} of 12`}</p>
    </div>
  );
});
PestcontrolMonthsRow.displayName = "PestcontrolMonthsRow";

export { PestcontrolMonthsRow };
