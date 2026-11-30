"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnShelfRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Shelf as written, for example Shelf B. */
  shelf: string;
  /** Rows of spaces on the shelf. */
  rows: number;
  /** Spaces in each row. */
  cols: number;
  /** Space numbers that hold the member's pieces, counted from 1 along each row. */
  mine: number[];
  /** Space numbers that hold other pieces. */
  taken: number[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A studio shelf row. A grid of numbered spaces, the member's spaces solid with a tick, other pieces marked with a cross, free spaces dashed, and every space named in words for a screen reader. A line gives the member's spaces and the free ones (2 of your spaces, 4 spaces free). The shelf is a prop, nothing is assigned. */
const KilnShelfRow = React.forwardRef<HTMLDivElement, KilnShelfRowProps>(({ shelf, rows, cols, mine, taken, className, ...props }, ref) => {
  const total = rows * cols;
  const free = Array.from({ length: total }, (_, i) => i + 1).filter((n) => !mine.includes(n) && !taken.includes(n)).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{shelf}</p>
      <ul className="mt-2 grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {Array.from({ length: total }, (_, i) => { const n = i + 1; const m = mine.includes(n); const t = !m && taken.includes(n); return (
          <li key={n} className={cn("flex min-h-10 flex-col items-center justify-center rounded-md border-2 p-1 text-xs", m ? "border-foreground bg-foreground text-background" : t ? "border-border bg-muted text-foreground" : "border-dashed border-border bg-card text-foreground")}>
            {m ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : t ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}
            <span>{n}</span>
            <span className="sr-only">{m ? "yours" : t ? "taken" : "free"}</span>
          </li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{plural(mine.length, "space")} yours, {free} free</p>
    </div>
  );
});
KilnShelfRow.displayName = "KilnShelfRow";

export { KilnShelfRow };
