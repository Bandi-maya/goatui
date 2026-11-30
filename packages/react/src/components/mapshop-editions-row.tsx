"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MapshopEditionsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Maps of the current edition on the shelf. */
  current: number;
  /** Maps of older editions on the shelf. */
  older: number;
}


/** An editions row. Two piles of sheets side by side, the current edition solid and the older editions as outlines, each with its count and word under it, and a line in words (Editions 9 current, 4 older). Counts are props from the counter, display only, nothing is advised. */
const MapshopEditionsRow = React.forwardRef<HTMLDivElement, MapshopEditionsRowProps>(({ current, older, className, ...props }, ref) => {
  const pile = (n: number, word: string, cls: string) => (
    <li className="flex flex-1 flex-col items-center gap-1"><span className="flex min-h-4 w-16 flex-col-reverse gap-0.5">{Array.from({ length: Math.min(n, 12) }, (_, i) => (<span key={i} className={cn("block h-1.5 rounded-sm border-2 border-foreground", cls)} />))}</span><span>{`${word} ${n}`}</span></li>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end text-xs font-bold tabular-nums text-foreground">{pile(current, "current", "bg-foreground")}{pile(older, "older", "bg-card")}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Editions ${current} current, ${older} older`}</p>
    </div>
  );
});
MapshopEditionsRow.displayName = "MapshopEditionsRow";

export { MapshopEditionsRow };
