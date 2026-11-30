"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrumbWasteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Loaves baked. */
  baked: number;
  /** Loaves sold. */
  sold: number;
  /** Loaves given away. */
  donated: number;
  /** Loaves thrown away. */
  binned: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A close of day row. One bar split into sold (solid), given away (hatched by a dashed edge) and thrown away (open), the counts in words (42 baked, 36 sold, 4 given away, 2 thrown away), and a note for any loaves not accounted for. Counts are props from the counter, nothing is judged. */
const CrumbWasteRow = React.forwardRef<HTMLDivElement, CrumbWasteRowProps>(({ baked, sold, donated, binned, className, ...props }, ref) => {
  const rest = baked - sold - donated - binned;
  const w = (n: number) => `${baked > 0 ? (Math.max(0, n) / baked) * 100 : 0}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-4 w-full overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="h-full bg-foreground" style={{ width: w(sold) }} /><span className="h-full border-x-2 border-dashed border-foreground bg-muted" style={{ width: w(donated) }} /><span className="h-full bg-card" style={{ width: w(binned) }} /></div>
      <ul className="mt-2 flex flex-col gap-0.5 text-xs text-foreground"><li>Sold {sold}</li><li>Given away {donated}</li><li>Thrown away {binned}</li></ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{baked} baked, {sold} sold, {donated} given away, {binned} thrown away{rest !== 0 ? `, ${plural(Math.abs(rest), "loaf").replace("loafs", "loaves")} ${rest > 0 ? "not accounted for" : "over the baked count"}` : ""}</p>
    </div>
  );
});
CrumbWasteRow.displayName = "CrumbWasteRow";

export { CrumbWasteRow };
