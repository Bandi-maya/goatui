"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkeinSwapRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Metres in 100 g of the yarn the pattern lists. */
  listedMetres: number;
  /** Metres in 100 g of the yarn offered in its place. */
  offeredMetres: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A yarn swap row. Two bars, one for the listed yarn and one for the offered yarn, in metres for 100 g, and the gap in words (Offered 190 m per 100 g, pattern lists 200 m, 10 m fewer, or 10 m more, or matches). The frame turns to the warning token when they differ. Figures are props from the labels, nothing is advised. */
const SkeinSwapRow = React.forwardRef<HTMLDivElement, SkeinSwapRowProps>(({ listedMetres, offeredMetres, className, ...props }, ref) => {
  const d = offeredMetres - listedMetres;
  const top = Math.max(listedMetres, offeredMetres, 1);
  const bar = (v: number, label: string, solid: boolean) => <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={top} aria-valuenow={v} className="h-3 w-full rounded-md border-2 border-foreground bg-card"><div className={cn("h-full rounded-md", solid ? "bg-foreground" : "border-r-2 border-dashed border-foreground bg-muted")} style={{ width: `${(v / top) * 100}%` }} /></div>;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d === 0 ? "plain" : "warning"], className)} {...props}>
      <div className="flex flex-col gap-1">{bar(listedMetres, "Listed yarn", false)}{bar(offeredMetres, "Offered yarn", true)}</div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d === 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{`Offered ${offeredMetres} m per 100 g, pattern lists ${listedMetres} m, ${d === 0 ? "matches" : `${Math.abs(d)} m ${d < 0 ? "fewer" : "more"}`}`}</p>
    </div>
  );
});
SkeinSwapRow.displayName = "SkeinSwapRow";

export { SkeinSwapRow };
