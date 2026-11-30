"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SaddleryDisciplinesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Riding disciplines with the saddles in stock. */
  disciplines: SaddleryDiscipline[];
}

export interface SaddleryDiscipline {
  id: string;
  /** Discipline as written, such as Dressage. */
  label: string;
  /** Saddles in stock. */
  saddles: number;
}

/** A saddles by discipline row. A bar for each discipline with the count at its end and a dot marking the busiest, and a line in words (Disciplines 3, 18 saddles, most Dressage). Counts are props from the counter, display only, nothing is advised. */
const SaddleryDisciplinesRow = React.forwardRef<HTMLDivElement, SaddleryDisciplinesRowProps>(({ disciplines, className, ...props }, ref) => {
  const total = disciplines.reduce((a, d) => a + d.saddles, 0);
  const top = Math.max(0, ...disciplines.map((d) => d.saddles));
  const most = disciplines.find((d) => d.saddles === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5">{disciplines.map((d) => (<li key={d.id} className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground"><span className="w-20 shrink-0">{d.label}</span><span className="flex flex-1 items-center"><span className="block h-0.5 bg-foreground" style={{ width: `${top === 0 ? 0 : (d.saddles / top) * 100}%` }} /><span className={cn("block h-3 w-3 shrink-0 rounded-full border-2 border-foreground", d === most ? "bg-foreground" : "bg-card")} /></span><span className="shrink-0">{d.saddles}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{disciplines.length === 0 || !most || total === 0 ? "Disciplines none in stock" : `Disciplines ${disciplines.length}, ${total} ${total === 1 ? "saddle" : "saddles"}, most ${most.label}`}</p>
    </div>
  );
});
SaddleryDisciplinesRow.displayName = "SaddleryDisciplinesRow";

export { SaddleryDisciplinesRow };
