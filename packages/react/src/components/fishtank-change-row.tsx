"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FishtankChangeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Litres of water changed. */
  changed: number;
  /** Litres of the tank. */
  litres: number;
}


/** A water change row. A bar filled to the share changed and a line in words (Changed 22 L of 112 L, 20%). The share is the litres changed over the tank, rounded. Litres are props from the desk, nothing is advised. */
const FishtankChangeRow = React.forwardRef<HTMLDivElement, FishtankChangeRowProps>(({ changed, litres, className, ...props }, ref) => {
  const pct = litres > 0 ? Math.round((changed / litres) * 100) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="h-3 w-full overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="block h-full bg-foreground" style={{ width: `${Math.min(100, pct)}%` }} /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Changed ${changed} L of ${litres} L, ${pct}%`}</p>
    </div>
  );
});
FishtankChangeRow.displayName = "FishtankChangeRow";

export { FishtankChangeRow };
