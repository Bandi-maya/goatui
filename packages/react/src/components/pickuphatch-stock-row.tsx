"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PickuphatchStockRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Packs on the shelf. */
  packs: number;
  /** Packs at which the hatch lists a reorder. */
  lineAt: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A shelf stock row. A bar with a mark at the reorder line and the packs on the shelf filled, and a line in words (Stock 12 packs, 3 above the 9 pack line, or Stock 6 packs, 3 below the 9 pack line). The frame turns to the warning token below the line. Counts are props from the hatch, nothing is advised. */
const PickuphatchStockRow = React.forwardRef<HTMLDivElement, PickuphatchStockRowProps>(({ packs, lineAt, className, ...props }, ref) => {
  const low = packs < lineAt;
  const span = Math.max(packs, lineAt, 1) * 1.2;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[low ? "warning" : "plain"], className)} {...props}>
      <div aria-hidden className="relative h-4 w-full rounded-md border-2 border-foreground bg-card"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${(packs / span) * 100}%` }} /><span className="absolute -inset-y-1 w-0.5 bg-foreground" style={{ left: `${(lineAt / span) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{low ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{packs === lineAt ? `Stock ${plural(packs, "pack")}, at the ${lineAt} pack line` : low ? `Stock ${plural(packs, "pack")}, ${lineAt - packs} below the ${lineAt} pack line` : `Stock ${plural(packs, "pack")}, ${packs - lineAt} above the ${lineAt} pack line`}</p>
    </div>
  );
});
PickuphatchStockRow.displayName = "PickuphatchStockRow";

export { PickuphatchStockRow };
