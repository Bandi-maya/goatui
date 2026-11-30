"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SmokehousePacksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Packs sealed. */
  sealed: number;
  /** Packs packed. */
  packed: number;
}


/** A packs row. A pack with a zigzag seal for each pack packed, solid with a tick for one sealed and an outline for one open, and a line in words (Packs 7 of 10 sealed). Counts are props from the shed, display only, nothing is advised. */
const SmokehousePacksRow = React.forwardRef<HTMLDivElement, SmokehousePacksRowProps>(({ sealed, packed, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(packed, 20) }, (_, i) => (<li key={i} className={cn("flex h-8 w-8 flex-col items-center justify-end rounded-md border-2 border-foreground pb-0.5", i < sealed ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < sealed ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Packs ${sealed} of ${packed} sealed`}</p>
    </div>
  );
});
SmokehousePacksRow.displayName = "SmokehousePacksRow";

export { SmokehousePacksRow };
