"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChimneysweepAreasRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Areas entries, each with its count. */
  areas: ChimneysweepArea[];
}

export interface ChimneysweepArea {
  id: string;
  /** Village area as written, such as Mill Lane. */
  label: string;
  /** Calls booked in the area. */
  calls: number;
}

/** An areas row. A bar for each village area, drawn across and as long as its calls with the name beside it, the largest solid, and a line in words (Areas 3 areas, 12 calls, most Mill Lane). Counts are props from the van, display only, nothing is advised. */
const ChimneysweepAreasRow = React.forwardRef<HTMLDivElement, ChimneysweepAreasRowProps>(({ areas, className, ...props }, ref) => {
  const total = areas.reduce((a, x) => a + x.calls, 0);
  const top = Math.max(0, ...areas.map((x) => x.calls));
  const most = areas.find((x) => x.calls === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">{areas.map((x) => (<li key={x.id} className="flex items-center gap-2"><span className="w-20 shrink-0 truncate">{x.label}</span><span className={cn("block h-4 rounded-sm border-2 border-foreground", x === most ? "bg-foreground" : "bg-card")} style={{ width: `${Math.max(8, top ? (x.calls / top) * 60 : 8)}%` }} /><span className="ml-auto">{x.calls}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{areas.length === 0 || !most || total === 0 ? "Areas none booked" : `Areas ${areas.length} ${areas.length === 1 ? "area" : "areas"}, ${total} ${total === 1 ? "call" : "calls"}, most ${most.label}`}</p>
    </div>
  );
});
ChimneysweepAreasRow.displayName = "ChimneysweepAreasRow";

export { ChimneysweepAreasRow };
