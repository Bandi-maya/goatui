"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TailorshopOffcutsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Offcuts entries, each with its count. */
  offcuts: TailorshopOffcut[];
}

export interface TailorshopOffcut {
  id: string;
  /** Cloth colour as written, such as Grey. */
  label: string;
  /** Metres left. */
  metres: number;
}

/** An offcuts row. A folded piece for each colour with its metres, the most solid, and a line in words (Offcuts 3 colours, 8 m, most Grey). Counts are props from the bench, display only, nothing is advised. */
const TailorshopOffcutsRow = React.forwardRef<HTMLDivElement, TailorshopOffcutsRowProps>(({ offcuts, className, ...props }, ref) => {
  const total = offcuts.reduce((a, x) => a + x.metres, 0);
  const top = Math.max(0, ...offcuts.map((x) => x.metres));
  const most = offcuts.find((x) => x.metres === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{offcuts.map((x) => (<li key={x.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 24 24" className="h-6 w-7" fill={x === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 7h18v10H3zM3 12h18" /></svg><span>{x.metres}</span><span>{x.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{offcuts.length === 0 || !most || total === 0 ? "Offcuts none left" : `Offcuts ${offcuts.length} ${offcuts.length === 1 ? "colour" : "colours"}, ${total} ${total === 1 ? "m" : "m"}, most ${most.label}`}</p>
    </div>
  );
});
TailorshopOffcutsRow.displayName = "TailorshopOffcutsRow";

export { TailorshopOffcutsRow };
