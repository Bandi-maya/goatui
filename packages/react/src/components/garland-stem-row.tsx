"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GarlandPiece {
  id: string;
  /** Piece as written, for example Bridal bouquet. */
  name: string;
  /** Stems in one piece. */
  stems: number;
  /** Pieces wanted. */
  count: number;
}

export interface GarlandStemRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pieces the order covers. */
  pieces: GarlandPiece[];
  /** Stems ordered from the grower. */
  ordered: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A stem count row. Each piece with its stems and count, a bar for the stems ordered against the stems the pieces need, and the result in words (Need 152 stems, 160 ordered, 8 spare, or 8 short). The frame turns to the warning token when short. Counts are props from the order, nothing is advised. */
const GarlandStemRow = React.forwardRef<HTMLDivElement, GarlandStemRowProps>(({ pieces, ordered, className, ...props }, ref) => {
  const need = pieces.reduce((a, p) => a + p.stems * p.count, 0);
  const d = ordered - need;
  const top = Math.max(need, ordered, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[d < 0 ? "warning" : "plain"], className)} {...props}>
      <ul className="flex flex-col gap-0.5">{pieces.map((p) => <li key={p.id} className="flex justify-between text-xs text-foreground"><span>{p.count} x {p.name}</span><span className="font-semibold">{plural(p.stems * p.count, "stem")}</span></li>)}</ul>
      <div role="meter" aria-label="Stems ordered" aria-valuemin={0} aria-valuemax={top} aria-valuenow={ordered} className="relative mt-2 h-3 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${(ordered / top) * 100}%` }} /><span aria-hidden className="absolute -top-1 h-5 w-0.5 bg-foreground" style={{ left: `${(need / top) * 100}%` }} /></div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d < 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Need ${plural(need, "stem")}, ${ordered} ordered, ${Math.abs(d)} ${d < 0 ? "short" : "spare"}`}</p>
    </div>
  );
});
GarlandStemRow.displayName = "GarlandStemRow";

export { GarlandStemRow };
