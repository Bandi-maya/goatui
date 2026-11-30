"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrienteerBibsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** First bib number in the run. */
  first: number;
  /** Last bib number in the run. */
  last: number;
  /** Bib numbers issued. */
  issued: number[];
}


/** A bib numbers row. A grid cell for each number from the first to the last up to thirty, solid when issued and dashed when spare, and a line in words (Bibs 12 of 20 issued, 8 spare). Numbers are props from the tent, nothing is advised. */
const OrienteerBibsRow = React.forwardRef<HTMLDivElement, OrienteerBibsRowProps>(({ first, last, issued, className, ...props }, ref) => {
  const all = Array.from({ length: Math.max(0, Math.min(last - first + 1, 30)) }, (_, i) => first + i);
  const n = all.filter((b) => issued.includes(b)).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-5 gap-1 sm:grid-cols-10">{all.map((b) => (<li key={b} className={cn("rounded-md border-2 border-foreground py-0.5 text-center text-xs font-bold tabular-nums", issued.includes(b) ? "bg-foreground text-card" : "border-dashed text-foreground")}>{b}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Bibs ${n} of ${all.length} issued, ${all.length - n} spare`}</p>
    </div>
  );
});
OrienteerBibsRow.displayName = "OrienteerBibsRow";

export { OrienteerBibsRow };
