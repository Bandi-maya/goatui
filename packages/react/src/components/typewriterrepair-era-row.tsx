"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TypewriterrepairEraRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Year the machine was made. */
  year: number;
  /** First year on the line. Defaults to 1900. */
  from?: number;
  /** Last year on the line. Defaults to 1980. */
  to?: number;
}


/** A year made row. A timeline from the first to the last year with a solid mark at the year the machine was made and the years at the ends, and a line in words (Era made 1952, line 1900 to 1980). Years are props from the bench, display only. */
const TypewriterrepairEraRow = React.forwardRef<HTMLDivElement, TypewriterrepairEraRowProps>(({ year, from = 1900, to = 1980, className, ...props }, ref) => {
  const span = Math.max(1, to - from);
  const pct = Math.min(100, Math.max(0, ((year - from) / span) * 100));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="px-2 text-xs font-bold tabular-nums text-foreground">
        <div className="relative h-6 border-b-2 border-foreground"><span className="absolute top-1 -ml-2 h-4 w-4 rounded-full border-2 border-foreground bg-foreground" style={{ left: `${pct}%` }} /></div>
        <div className="mt-0.5 flex justify-between"><span>{from}</span><span>{to}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Era made ${year}, line ${from} to ${to}`}</p>
    </div>
  );
});
TypewriterrepairEraRow.displayName = "TypewriterrepairEraRow";

export { TypewriterrepairEraRow };
