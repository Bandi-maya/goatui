"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TypewriterrepairRibbonRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Ribbon colour as a word, such as black. */
  colour: string;
  /** Percent of the ribbon still inked, 0 to 100. */
  inked: number;
}


/** A ribbon row. A strip between two spools filled to the percent inked, and a line in words (Ribbon black, 60 percent inked). Values are props from the bench, display only, nothing is advised. */
const TypewriterrepairRibbonRow = React.forwardRef<HTMLDivElement, TypewriterrepairRibbonRowProps>(({ colour, inked, className, ...props }, ref) => {
  const pct = Math.min(100, Math.max(0, inked));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-1">
        <span className="h-7 w-7 shrink-0 rounded-full border-2 border-foreground bg-card" />
        <span className="h-4 flex-1 border-y-2 border-foreground bg-card"><span className="block h-full bg-foreground" style={{ width: `${pct}%` }} /></span>
        <span className="h-7 w-7 shrink-0 rounded-full border-2 border-foreground bg-card" />
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Ribbon ${colour}, ${pct} percent inked`}</p>
    </div>
  );
});
TypewriterrepairRibbonRow.displayName = "TypewriterrepairRibbonRow";

export { TypewriterrepairRibbonRow };
