"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SmokehouseLabelsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Labels printed. */
  printed: number;
  /** Packs needing a label. */
  packs: number;
}


/** A labels row. A label with a folded corner for each pack, solid for one printed and an outline for one to print, and a line in words (Labels 6 of 9 printed). Counts are props from the shed, display only, nothing is advised. */
const SmokehouseLabelsRow = React.forwardRef<HTMLDivElement, SmokehouseLabelsRowProps>(({ printed, packs, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(packs, 20) }, (_, i) => (<li key={i} className="text-foreground"><svg aria-hidden viewBox="0 0 24 18" className="h-5 w-7" fill={i < printed ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M2 2h14l6 6v8H2z" /></svg></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Labels ${printed} of ${packs} printed`}</p>
    </div>
  );
});
SmokehouseLabelsRow.displayName = "SmokehouseLabelsRow";

export { SmokehouseLabelsRow };
