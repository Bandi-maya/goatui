"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GlasshouseGraftsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Grafts grafted. */
  grafted: number;
  /** Grafts to graft. */
  grafts: number;
}


/** A grafts row. A graft union for each graft to graft, solid with a tick for one grafted and an outline for one open, and a line in words (Grafts 2 of 5 grafts grafted). Counts are props from the bench, display only, nothing is advised. */
const GlasshouseGraftsRow = React.forwardRef<HTMLDivElement, GlasshouseGraftsRowProps>(({grafted, grafts, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(grafts, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < grafted ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < grafted ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 18 V9 M10 9 L4 3 M10 9 L16 3" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Grafts ${grafted} of ${grafts} grafts grafted`}</p>
    </div>
  );
});
GlasshouseGraftsRow.displayName = "GlasshouseGraftsRow";

export { GlasshouseGraftsRow };
