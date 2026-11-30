"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyshopCombsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Comb sections cut. */
  cut: number;
  /** Comb sections boxed. */
  boxed: number;
}


/** A comb sections row. Two bars, cut and boxed, sized to their counts with the word and number at the end of each, and a line in words (Combs 12 cut, 8 boxed). Counts are props from the counter, display only, nothing is advised. */
const HoneyshopCombsRow = React.forwardRef<HTMLDivElement, HoneyshopCombsRowProps>(({ cut, boxed, className, ...props }, ref) => {
  const max = Math.max(1, cut, boxed);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-col gap-1.5 text-xs font-bold tabular-nums text-foreground">
        <div className="flex items-center gap-2"><span className="w-12 shrink-0">cut</span><span className="h-3 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-card" style={{ width: `${(cut / max) * 100}%`, boxShadow: "inset 0 0 0 2px currentColor" }} /></span><span className="w-6 text-right">{cut}</span></div>
        <div className="flex items-center gap-2"><span className="w-12 shrink-0">boxed</span><span className="h-3 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${(boxed / max) * 100}%` }} /></span><span className="w-6 text-right">{boxed}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Combs ${cut} cut, ${boxed} boxed`}</p>
    </div>
  );
});
HoneyshopCombsRow.displayName = "HoneyshopCombsRow";

export { HoneyshopCombsRow };
