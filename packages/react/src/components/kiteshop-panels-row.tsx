"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KiteshopPanelsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Panels cut so far. */
  cut: number;
  /** Panels in the pattern. */
  panels: number;
}


/** A panels cut row. A row of kite-shaped marks, a solid mark with a tick for each panel cut and an outline for each left, and a line in words (Panels 18 of 24 cut). Counts are props from the bench, display only, nothing is advised. */
const KiteshopPanelsRow = React.forwardRef<HTMLDivElement, KiteshopPanelsRowProps>(({ cut, panels, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1">{Array.from({ length: Math.min(panels, 40) }, (_, i) => (<li key={i} className={cn("flex h-5 w-5 items-center justify-center rounded-sm border-2 border-foreground", i < cut ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < cut ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Panels ${cut} of ${panels} cut`}</p>
    </div>
  );
});
KiteshopPanelsRow.displayName = "KiteshopPanelsRow";

export { KiteshopPanelsRow };
