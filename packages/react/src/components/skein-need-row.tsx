"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkeinNeedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Metres of yarn the pattern lists. */
  needMetres: number;
  /** Metres in one skein. */
  perSkeinMetres: number;
  /** Skeins in the basket. */
  skeins: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A yardage row. A bar for the metres in the basket against the metres the pattern lists, and the result in words (Need 640 m, 4 skeins of 200 m give 800 m, 160 m spare, or 240 m short). The frame turns to the warning token when short. Metres are props from the label and the pattern, nothing is advised. */
const SkeinNeedRow = React.forwardRef<HTMLDivElement, SkeinNeedRowProps>(({ needMetres, perSkeinMetres, skeins, className, ...props }, ref) => {
  const have = perSkeinMetres * skeins;
  const d = have - needMetres;
  const top = Math.max(have, needMetres, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d < 0 ? "warning" : "plain"], className)} {...props}>
      <div role="meter" aria-label="Metres in the basket" aria-valuemin={0} aria-valuemax={top} aria-valuenow={have} className="relative h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${(have / top) * 100}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(needMetres / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d < 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Need ${needMetres} m, ${plural(skeins, "skein")} of ${perSkeinMetres} m give ${have} m, ${Math.abs(d)} m ${d < 0 ? "short" : "spare"}`}</p>
    </div>
  );
});
SkeinNeedRow.displayName = "SkeinNeedRow";

export { SkeinNeedRow };
