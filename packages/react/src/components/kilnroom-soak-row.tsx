"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnroomSoakRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes held at temperature so far. */
  held: number;
  /** Minutes planned for the soak. */
  planned: number;
}


/** A soak hold row. A bar filled in step with the minutes held and the two numbers over it, and a line in words (Soak 10 of 15 min held, or Soak all 15 min held). Minutes are props from the desk, nothing is advised. */
const KilnroomSoakRow = React.forwardRef<HTMLDivElement, KilnroomSoakRowProps>(({ held, planned, className, ...props }, ref) => {
  const h = Math.min(held, planned);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-baseline justify-between text-foreground"><span className="text-lg font-bold tabular-nums">{h}</span><span className="text-xs font-semibold tabular-nums">{`of ${planned} min`}</span></div>
      <span aria-hidden className="relative mt-1 block h-3 rounded-md border-2 border-foreground"><span className="absolute inset-y-0 left-0 bg-foreground" style={{ width: `${planned > 0 ? (h / planned) * 100 : 0}%` }} /></span>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{h >= planned ? `Soak all ${planned} min held` : `Soak ${h} of ${planned} min held`}</p>
    </div>
  );
});
KilnroomSoakRow.displayName = "KilnroomSoakRow";

export { KilnroomSoakRow };
