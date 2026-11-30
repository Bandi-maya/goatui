"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CandlemakerSinkageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Candles with the dip measured. */
  candles: CandlemakerCandle[];
}

export interface CandlemakerCandle {
  id: string;
  /** Candle as written. */
  label: string;
  /** Dip in the top in millimetres. */
  mm: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A sinkage row. A column hanging from a top line for each candle, long as the dip, with the millimetres under it, and a line in words (Sinkage 3 candles, deepest 4 mm). Dips are props from the desk, nothing is advised. */
const CandlemakerSinkageRow = React.forwardRef<HTMLDivElement, CandlemakerSinkageRowProps>(({ candles, className, ...props }, ref) => {
  const deep = Math.max(1, ...candles.map((c) => c.mm));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 border-t-4 border-foreground">{candles.map((c) => (<li key={c.id} className="flex flex-col items-center gap-1 text-xs font-bold tabular-nums text-foreground"><span className="block w-3 rounded-b-md bg-foreground" style={{ height: `${4 + (c.mm / deep) * 32}px` }} /><span>{`${c.mm} mm`}</span><span className="font-semibold text-muted-foreground">{c.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{candles.length === 0 ? "Sinkage none measured" : `Sinkage ${plural(candles.length, "candle")}, deepest ${deep} mm`}</p>
    </div>
  );
});
CandlemakerSinkageRow.displayName = "CandlemakerSinkageRow";

export { CandlemakerSinkageRow };
