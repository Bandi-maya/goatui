"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChimneysweepLinersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Liners entries, each with its count. */
  diameters: ChimneysweepLiner[];
}

export interface ChimneysweepLiner {
  id: string;
  /** Liner diameter in millimetres. */
  mm: number;
  /** Liners in stock. */
  liners: number;
}

/** A liners row. A tube end for each diameter drawn wider for a bigger size with the millimetres and count under it, and a line in words (Liners 3 diameters, 8 liners, widest 200 mm). Counts are props from the van, display only, nothing is advised. */
const ChimneysweepLinersRow = React.forwardRef<HTMLDivElement, ChimneysweepLinersRowProps>(({ diameters, className, ...props }, ref) => {
  const total = diameters.reduce((a, x) => a + x.liners, 0);
  const top = Math.max(0, ...diameters.map((x) => x.mm));
  const most = diameters.find((x) => x.mm === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{diameters.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="shrink-0" style={{ width: `${Math.max(14, top ? (x.mm / top) * 32 : 14)}px`, height: `${Math.max(14, top ? (x.mm / top) * 32 : 14)}px` }} fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M4 12a8 8 0 1016 0a8 8 0 10-16 0zM8 12a4 4 0 108 0 4 4 0 10-8 0z" /></svg><span>{x.liners}</span><span>{x.mm}{" mm"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{diameters.length === 0 || !most || total === 0 ? "Liners none in stock" : `Liners ${diameters.length} ${diameters.length === 1 ? "diameter" : "diameters"}, ${total} ${total === 1 ? "liner" : "liners"}, widest ${most.mm} mm`}</p>
    </div>
  );
});
ChimneysweepLinersRow.displayName = "ChimneysweepLinersRow";

export { ChimneysweepLinersRow };
