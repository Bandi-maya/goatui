"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HallbookingSetupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Layouts the hall offers. */
  layouts: string[];
  /** Index of the layout chosen. */
  chosen: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A room layout row. One option per layout in a row, the chosen one filled with a tick and the others outlined, and a line in words (Layout Cabaret, 2 of 3). Options are props from the desk, nothing is advised. */
const HallbookingSetupRow = React.forwardRef<HTMLDivElement, HallbookingSetupRowProps>(({ layouts, chosen, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <ul aria-hidden className="flex flex-wrap gap-1">{layouts.map((l, i) => (<li key={l} className={cn("inline-flex items-center gap-1 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold", i === chosen ? "bg-foreground text-card" : "text-foreground")}>{i === chosen ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{l}</li>))}</ul>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Layout ${layouts[chosen] ?? "none"}, ${chosen + 1} of ${layouts.length}`}</p>
  </div>
));
HallbookingSetupRow.displayName = "HallbookingSetupRow";

export { HallbookingSetupRow };
