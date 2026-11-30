"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GaragedoorWeightRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Door weight in kilograms. */
  kg: number;
  /** Weight the opener is rated for in kilograms. */
  rated: number;
}


/** A door weight row. A bar filled to the door weight with a tall mark at the opener rating, a dashed part past the mark when over, and a line in words (Weight 62 of 80 kg rated). Both values are props from the desk, nothing is advised. */
const GaragedoorWeightRow = React.forwardRef<HTMLDivElement, GaragedoorWeightRowProps>(({ kg, rated, className, ...props }, ref) => {
  const max = Math.max(kg, rated) * 1.1 || 1;
  const over = kg > rated;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", over ? "border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="relative h-4 rounded-md border-2 border-foreground">
        <div className="h-full bg-foreground" style={{ width: `${(Math.min(kg, rated) / max) * 100}%` }} />
        {over ? <div className="absolute inset-y-0 border-2 border-dashed border-foreground" style={{ left: `${(rated / max) * 100}%`, width: `${((kg - rated) / max) * 100}%` }} /> : null}
        <span className="absolute -top-1.5 -bottom-1.5 border-l-4 border-foreground" style={{ left: `${(rated / max) * 100}%` }} />
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{over ? `Weight ${kg} kg, ${kg - rated} kg over the ${rated} kg rating` : `Weight ${kg} of ${rated} kg rated`}</p>
    </div>
  );
});
GaragedoorWeightRow.displayName = "GaragedoorWeightRow";

export { GaragedoorWeightRow };
