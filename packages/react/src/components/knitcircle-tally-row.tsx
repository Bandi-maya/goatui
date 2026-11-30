"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KnitcircleTallyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rows knitted so far in the challenge. */
  rows: number;
}


/** A row tally row. Tally marks drawn in groups of five, four strokes and a strike across, and a line in words (Tally 17 rows). The count is a prop from the desk, display only, nothing is advised. */
const KnitcircleTallyRow = React.forwardRef<HTMLDivElement, KnitcircleTallyRowProps>(({ rows, className, ...props }, ref) => {
  const n = Math.min(Math.max(0, Math.floor(rows)), 100);
  const groups = Math.floor(n / 5);
  const rest = n % 5;
  const stroke = <span className="block h-6 w-0.5 bg-foreground" />;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap items-center gap-3">
        {Array.from({ length: groups }, (_, g) => (<span key={g} className="relative flex gap-1">{[0, 1, 2, 3].map((i) => (<span key={i}>{stroke}</span>))}<span className="absolute left-0 right-0 top-2.5 h-0.5 -rotate-12 bg-foreground" /></span>))}
        {rest > 0 ? (<span className="flex gap-1">{Array.from({ length: rest }, (_, i) => (<span key={i}>{stroke}</span>))}</span>) : null}
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Tally ${rows} ${rows === 1 ? "row" : "rows"}`}</p>
    </div>
  );
});
KnitcircleTallyRow.displayName = "KnitcircleTallyRow";

export { KnitcircleTallyRow };
