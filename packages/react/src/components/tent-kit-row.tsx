"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TentKitPiece {
  id: string;
  /** Piece as written, for example Pegs. */
  name: string;
  /** Count handed out. */
  out: number;
  /** Count handed back, left out until counted. */
  back?: number;
}

export interface TentKitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Counted pieces of the hire kit. */
  pieces: TentKitPiece[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A kit count row. Each piece with the count out and back, a tick when all are back, a cross and the number short when not, and a dashed outline while not yet counted, and a line in words (2 of 3 pieces counted back, 2 short). Counts are props from the desk, nothing is charged. */
const TentKitRow = React.forwardRef<HTMLDivElement, TentKitRowProps>(({ pieces, className, ...props }, ref) => {
  const counted = pieces.filter((p) => p.back !== undefined);
  const short = counted.reduce((a, p) => a + Math.max(0, p.out - (p.back ?? 0)), 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {pieces.map((p) => { const none = p.back === undefined; const gap = none ? 0 : Math.max(0, p.out - (p.back ?? 0)); return (
          <li key={p.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", none ? "border-dashed border-border text-muted-foreground" : "border-border")}><span className="text-sm font-semibold">{p.name}</span><span className="inline-flex items-center gap-1 font-semibold">{none ? `Out ${p.out}, not counted` : gap > 0 ? <><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>{`Out ${p.out}, back ${p.back}, short by ${gap}`}</> : <><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>{`Out ${p.out}, all back`}</>}</span></li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{counted.length} of {plural(pieces.length, "piece")} counted back, {short === 0 ? "none short" : `${short} short`}</p>
    </div>
  );
});
TentKitRow.displayName = "TentKitRow";

export { TentKitRow };
