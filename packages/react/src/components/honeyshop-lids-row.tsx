"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyshopLidsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lid sizes with the count in stock. */
  sizes: HoneyshopLid[];
}

export interface HoneyshopLid {
  id: string;
  /** Size as written, such as 63 mm. */
  label: string;
  /** Lids in stock. */
  count: number;
}

/** A lid sizes row. A ruled list with a dotted leader from each size to its count, a count of zero reads out, and a line in words (Lids 2 of 3 sizes in stock). Counts are props from the counter, display only, nothing is advised. */
const HoneyshopLidsRow = React.forwardRef<HTMLDivElement, HoneyshopLidsRowProps>(({ sizes, className, ...props }, ref) => {
  const n = sizes.filter((s) => s.count > 0).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">{sizes.map((s) => (<li key={s.id} className="flex items-end gap-1"><span>{s.label}</span><span className="mb-1 flex-1 border-b-2 border-dotted border-foreground" /><span>{s.count > 0 ? s.count : "out"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sizes.length === 0 ? "Lids none listed" : `Lids ${n} of ${sizes.length} sizes in stock`}</p>
    </div>
  );
});
HoneyshopLidsRow.displayName = "HoneyshopLidsRow";

export { HoneyshopLidsRow };
