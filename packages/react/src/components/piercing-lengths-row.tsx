"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PiercingLengthsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bars in stock counted by length. */
  sizes: PiercingLength[];
}

export interface PiercingLength {
  id: string;
  /** Length as written, such as 8 mm. */
  label: string;
  /** Bars in stock. */
  bars: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A bar lengths row. A column for each length sized by the bars in stock with the count over it and the most stocked length solid, and a line in words (Lengths 4 sizes, 19 bars, most 8 mm). Counts are props from the desk, nothing is advised. */
const PiercingLengthsRow = React.forwardRef<HTMLDivElement, PiercingLengthsRowProps>(({ sizes, className, ...props }, ref) => {
  const top = Math.max(1, ...sizes.map((s) => s.bars));
  const total = sizes.reduce((a, s) => a + s.bars, 0);
  const most = sizes.find((s) => s.bars === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-2 text-xs font-bold tabular-nums text-foreground">{sizes.map((s) => (<li key={s.id} className="flex flex-1 flex-col items-center gap-1"><span>{s.bars}</span><span className="flex h-12 w-full items-end"><span className={cn("block w-full rounded-md border-2 border-foreground", s === most ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(8, (s.bars / top) * 100)}%` }} /></span><span>{s.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{sizes.length === 0 || !most ? "Lengths none in stock" : `Lengths ${plural(sizes.length, "size")}, ${plural(total, "bar")}, most ${most.label}`}</p>
    </div>
  );
});
PiercingLengthsRow.displayName = "PiercingLengthsRow";

export { PiercingLengthsRow };
