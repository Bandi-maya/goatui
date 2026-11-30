"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DoorcallFuelRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Litres of fuel in the van. */
  litres: number;
  /** Litres the van tank holds. */
  tankLitres: number;
}


/** A van fuel row. A gauge from E to F filled to the share of the tank and a line in words (Fuel 31 of 50 L, 62%). The share is rounded. Litres are props from the desk, nothing is advised. */
const DoorcallFuelRow = React.forwardRef<HTMLDivElement, DoorcallFuelRowProps>(({ litres, tankLitres, className, ...props }, ref) => {
  const pct = tankLitres > 0 ? Math.min(100, Math.round((litres / tankLitres) * 100)) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-2 text-xs font-bold text-foreground"><span>E</span><span className="h-4 flex-1 overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="block h-full bg-foreground" style={{ width: `${pct}%` }} /></span><span>F</span></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Fuel ${litres} of ${tankLitres} L, ${pct}%`}</p>
    </div>
  );
});
DoorcallFuelRow.displayName = "DoorcallFuelRow";

export { DoorcallFuelRow };
