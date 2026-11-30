"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarlandMake {
  id: string;
  /** Piece as written, for example Buttonholes. */
  name: string;
  /** Pieces wanted. */
  count: number;
  /** Pieces made so far. */
  made: number;
}

export interface GarlandPieceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pieces to make for the day. */
  makes: GarlandMake[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A pieces made row. Each kind with a bar for the pieces made and a count in words (3 of 4), a tick when all are made, and a line for the lot (10 of 15 pieces made). Counts are props from the bench, nothing is tracked. */
const GarlandPieceRow = React.forwardRef<HTMLDivElement, GarlandPieceRowProps>(({ makes, className, ...props }, ref) => {
  const total = makes.reduce((a, m) => a + m.count, 0);
  const made = makes.reduce((a, m) => a + Math.min(m.made, m.count), 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {makes.map((m) => <li key={m.id}><p className="flex items-center justify-between gap-2 text-xs text-foreground"><span className="text-sm font-semibold">{m.name}</span><span className="inline-flex items-center gap-1 font-semibold">{m.made >= m.count ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{Math.min(m.made, m.count)} of {m.count}</span></p><div role="meter" aria-label={m.name} aria-valuemin={0} aria-valuemax={m.count} aria-valuenow={Math.min(m.made, m.count)} className="mt-1 h-2.5 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${m.count > 0 ? Math.min(100, (m.made / m.count) * 100) : 0}%` }} /></div></li>)}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{made} of {plural(total, "piece")} made</p>
    </div>
  );
});
GarlandPieceRow.displayName = "GarlandPieceRow";

export { GarlandPieceRow };
