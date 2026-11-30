"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MouldlineOffcutRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lengths of the pieces the job needs, in centimetres. */
  needs: number[];
  /** Lengths of the offcuts on the rack, in centimetres. */
  offcuts: number[];
}


/** An offcut use row. Each piece the job needs with the offcut it can come from (From a 62 cm offcut with a tick) or Cut from a new stick with a dashed outline, using the shortest offcut that is long enough once each, and a line that counts them (3 of 4 pieces from offcuts). Lengths are props from the bench, nothing is cut. */
const MouldlineOffcutRow = React.forwardRef<HTMLDivElement, MouldlineOffcutRowProps>(({ needs, offcuts, className, ...props }, ref) => {
  const free = [...offcuts].sort((a, b) => a - b);
  const pick = new Map<number, number>();
  needs.map((n, i) => ({ n, i })).sort((a, b) => b.n - a.n).forEach(({ n, i }) => { const k = free.findIndex((o) => o >= n); if (k >= 0) { pick.set(i, free[k]); free.splice(k, 1); } });
  const k = pick.size;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {needs.map((n, i) => { const o = pick.get(i); return (
          <li key={i} className={cn("flex items-center justify-between gap-3 rounded-md border-2 bg-card p-3", o === undefined ? "border-dashed border-border" : "border-border")}>
            <span className="text-sm font-semibold text-foreground">{`Piece ${i + 1}, ${n} cm`}</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{o === undefined ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{o === undefined ? "Cut from a new stick" : `From a ${o} cm offcut`}</span>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{k === 0 ? "No pieces from offcuts" : k === needs.length ? `All ${needs.length} pieces from offcuts` : `${k} of ${needs.length} pieces from offcuts`}</p>
    </div>
  );
});
MouldlineOffcutRow.displayName = "MouldlineOffcutRow";

export { MouldlineOffcutRow };
