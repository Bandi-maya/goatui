"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SmokehouseVentsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Vents open. */
  open: number;
  /** Vents on the shed. */
  vents: number;
}


/** A vents row. A slatted vent for each vent, solid with a tick for one open and an outline with a cross for one shut, and a line in words (Vents 3 of 4 open). Counts are props from the shed, display only, nothing is advised. */
const SmokehouseVentsRow = React.forwardRef<HTMLDivElement, SmokehouseVentsRowProps>(({ open, vents, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap justify-around gap-2">{Array.from({ length: Math.min(vents, 10) }, (_, i) => (<li key={i} className={cn("flex h-9 w-9 items-center justify-center rounded-md border-2 border-foreground", i < open ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < open ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Vents ${open} of ${vents} open`}</p>
    </div>
  );
});
SmokehouseVentsRow.displayName = "SmokehouseVentsRow";

export { SmokehouseVentsRow };
