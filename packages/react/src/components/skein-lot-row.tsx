"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkeinLotSkein {
  id: string;
  /** Colourway as written. */
  name: string;
  /** Dye lot as printed on the band. */
  lot: string;
}

export interface SkeinLotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Skeins in the basket with their dye lots. */
  skeins: SkeinLotSkein[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A dye lot row. Each skein with its lot in a cell, outlined solid when it matches the first lot and dashed when it does not, and the result in words (All 3 skeins from lot A12, or 2 dye lots across 3 skeins). The frame turns to the warning token when lots differ. Lots are props from the bands, nothing is advised. */
const SkeinLotRow = React.forwardRef<HTMLDivElement, SkeinLotRowProps>(({ skeins, className, ...props }, ref) => {
  const lots = Array.from(new Set(skeins.map((s) => s.lot)));
  const mixed = lots.length > 1;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[mixed ? "warning" : "plain"], className)} {...props}>
      <ul className="flex flex-col gap-1">
        {skeins.map((s) => <li key={s.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", s.lot === skeins[0].lot ? "border-foreground" : "border-dashed border-border")}><span className="text-sm font-semibold">{s.name}</span><span className="font-semibold">Lot {s.lot}</span></li>)}
      </ul>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{mixed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{mixed ? `${lots.length} dye lots across ${plural(skeins.length, "skein")}` : skeins.length === 0 ? "No skeins" : `All ${plural(skeins.length, "skein")} from lot ${lots[0]}`}</p>
    </div>
  );
});
SkeinLotRow.displayName = "SkeinLotRow";

export { SkeinLotRow };
