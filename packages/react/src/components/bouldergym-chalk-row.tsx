"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BouldergymChalkRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Chalk bins with their level. */
  bins: BouldergymBin[];
}

export interface BouldergymBin {
  id: string;
  /** Bin as written. */
  label: string;
  /** Level of the bin. */
  level: "full" | "low" | "empty";
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A chalk bins row. A tub for each bin filled full, half or empty with the word beside it, and a line in words (Chalk 3 bins, 1 full, 1 low, 1 empty). Levels are props from the desk, nothing is advised. */
const BouldergymChalkRow = React.forwardRef<HTMLDivElement, BouldergymChalkRowProps>(({ bins, className, ...props }, ref) => {
  const c = (l: BouldergymBin["level"]) => bins.filter((b) => b.level === l).length;
  const h = { full: "100%", low: "40%", empty: "0%" } as const;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-3">{bins.map((b) => (<li key={b.id} className="flex flex-col items-center gap-0.5 text-xs font-bold text-foreground"><span className="flex h-10 w-12 items-end rounded-b-md border-2 border-foreground bg-card"><span className="block w-full bg-foreground" style={{ height: h[b.level] }} /></span><span>{b.label}</span><span className="font-semibold">{b.level}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bins.length === 0 ? "Chalk none listed" : `Chalk ${plural(bins.length, "bin")}, ${c("full")} full, ${c("low")} low, ${c("empty")} empty`}</p>
    </div>
  );
});
BouldergymChalkRow.displayName = "BouldergymChalkRow";

export { BouldergymChalkRow };
