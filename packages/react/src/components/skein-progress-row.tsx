"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkeinProgressRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rows in the pattern. */
  rows: number;
  /** Rows worked so far. */
  done: number;
  /** Rows in one pattern repeat, left out when there is none. */
  repeatRows?: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A rows worked row. A bar for the rows worked with a mark at each repeat, and the count in words (Row 84 of 120, 36 to go, 7 repeats done, or Finished, 120 rows, or Not started, 120 rows). Rows are props from the count kept, nothing is tracked. */
const SkeinProgressRow = React.forwardRef<HTMLDivElement, SkeinProgressRowProps>(({ rows, done, repeatRows, className, ...props }, ref) => {
  const marks = repeatRows && repeatRows > 0 ? Math.floor((rows - 1) / repeatRows) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div role="meter" aria-label="Rows worked" aria-valuemin={0} aria-valuemax={rows} aria-valuenow={Math.min(done, rows)} className="relative h-4 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${rows > 0 ? Math.min(100, (done / rows) * 100) : 0}%` }} />{Array.from({ length: marks }, (_, i) => <span key={i} aria-hidden className="absolute -top-1 h-6 w-0.5 bg-foreground" style={{ left: `${(((i + 1) * (repeatRows ?? 1)) / rows) * 100}%` }} />)}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{done <= 0 ? `Not started, ${rows} rows` : done >= rows ? `Finished, ${rows} rows` : `Row ${done} of ${rows}, ${rows - done} to go${repeatRows && repeatRows > 0 ? `, ${plural(Math.floor(done / repeatRows), "repeat")} done` : ""}`}</p>
    </div>
  );
});
SkeinProgressRow.displayName = "SkeinProgressRow";

export { SkeinProgressRow };
