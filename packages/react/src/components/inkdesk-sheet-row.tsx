"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkdeskSheetRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Designs on the flash sheet. */
  designs: InkdeskDesign[];
}

export interface InkdeskDesign {
  id: string;
  /** Design as written, for example Swallow. */
  name: string;
  /** True once the design has been used. */
  taken: boolean;
}

/** A flash sheet row. A tile for each design with Free and a tick or Taken and a cross with a dashed outline, and a line that counts them (5 of 8 designs free, All 8 designs free, No designs free). Designs and states are props from the studio, nothing is reserved. */
const InkdeskSheetRow = React.forwardRef<HTMLDivElement, InkdeskSheetRowProps>(({ designs, className, ...props }, ref) => {
  const free = designs.filter((d) => !d.taken).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="grid grid-cols-2 gap-2">
        {designs.map((d) => (
          <li key={d.id} className={cn("rounded-md border-2 bg-card p-3", d.taken ? "border-dashed border-border" : "border-border")}>
            <span className="block text-sm font-semibold text-foreground">{d.name}</span>
            <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{d.taken ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{d.taken ? "Taken" : "Free"}</span>
          </li>))}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{free === designs.length ? `All ${designs.length} designs free` : free === 0 ? "No designs free" : `${free} of ${designs.length} designs free`}</p>
    </div>
  );
});
InkdeskSheetRow.displayName = "InkdeskSheetRow";

export { InkdeskSheetRow };
