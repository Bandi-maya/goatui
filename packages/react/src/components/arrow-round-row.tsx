"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ArrowScore = number | "M";

export interface ArrowRoundRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Round as written, for example Practice round, 18 m. */
  round: string;
  /** Scores for each end, one entry per arrow. A miss is M and scores nothing. */
  ends: ArrowScore[][];
  /** Highest score for one arrow. */
  maxPerArrow?: number;
  /** Arrows in each end. */
  arrowsPerEnd?: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A scoring round row. The round name and a table with one line for each end, the arrow scores in order (a miss shown as M) and the end total, then a line with the running total against the most the shot ends could score (Total 54 of 90 after 3 ends). Scores are props, nothing is added up for advice or ranking. */
const ArrowRoundRow = React.forwardRef<HTMLDivElement, ArrowRoundRowProps>(({ round, ends, maxPerArrow = 10, arrowsPerEnd = 3, className, ...props }, ref) => {
  const sums = ends.map((e) => e.reduce<number>((a, s) => a + (s === "M" ? 0 : s), 0));
  const total = sums.reduce((a, b) => a + b, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{round}</p>
      <table className="mt-2 w-full text-xs text-foreground">
        <thead><tr className="text-left text-muted-foreground"><th scope="col" className="py-0.5 font-normal">End</th><th scope="col" className="py-0.5 font-normal">Arrows</th><th scope="col" className="py-0.5 text-right font-normal">Total</th></tr></thead>
        <tbody>{ends.map((e, i) => (
          <tr key={i} className="border-t-2 border-border"><th scope="row" className="py-1 text-left font-semibold">{i + 1}</th><td className="py-1"><span className="flex gap-1">{e.map((s, k) => <span key={k} className={cn("inline-flex h-6 min-w-6 items-center justify-center rounded-md border-2 px-1 font-semibold", s === "M" ? "border-dashed border-border" : s === maxPerArrow ? "border-foreground bg-foreground text-background" : "border-border")}>{s}</span>)}</span></td><td className="py-1 text-right font-semibold">{sums[i]}</td></tr>
        ))}</tbody>
      </table>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{ends.length === 0 ? "No ends shot" : `Total ${total} of ${ends.length * arrowsPerEnd * maxPerArrow} after ${plural(ends.length, "end")}`}</p>
    </div>
  );
});
ArrowRoundRow.displayName = "ArrowRoundRow";

export { ArrowRoundRow };
