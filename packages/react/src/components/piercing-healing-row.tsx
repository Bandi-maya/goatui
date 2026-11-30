"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PiercingHealingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Weeks since the piercing was done. */
  weeks: number;
  /** Usual healing weeks for this piercing, set by the parent. */
  usual: number;
}


/** A healing weeks row. A cell for each week, solid for weeks gone with a heavy outline on the usual last week, and a line in words (Healing 6 of 12 weeks). Weeks are props from the desk, display only, nothing is advised. */
const PiercingHealingRow = React.forwardRef<HTMLDivElement, PiercingHealingRowProps>(({ weeks, usual, className, ...props }, ref) => {
  const total = Math.min(Math.max(weeks, usual), 26);
  const past = weeks > usual;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", past ? "border-warning" : "border-border", className)} {...props}>
      <ol aria-hidden className="flex gap-0.5">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("h-6 flex-1 rounded-md border-2 border-foreground", i < weeks ? "bg-foreground" : "bg-card", i + 1 === usual && "border-4")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{past ? `Healing ${weeks} weeks, ${weeks - usual} past the usual ${usual}` : `Healing ${weeks} of ${usual} weeks`}</p>
    </div>
  );
});
PiercingHealingRow.displayName = "PiercingHealingRow";

export { PiercingHealingRow };
