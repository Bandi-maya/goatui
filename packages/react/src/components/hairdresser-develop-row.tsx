"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairdresserDevelopRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes the colour has developed. */
  minutes: number;
  /** Target minutes for the colour. */
  target: number;
}


/** A colour development row. A bar filled to the minutes with a tall mark at the target and the minutes at the right, and a line in words (Develop 20 of 35 min). Minutes and the target are props from the desk, nothing is advised. */
const HairdresserDevelopRow = React.forwardRef<HTMLDivElement, HairdresserDevelopRowProps>(({ minutes, target, className, ...props }, ref) => {
  const max = Math.max(minutes, target) * 1.1 || 1;
  const over = minutes > target;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", over ? "border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground">
        <span className="relative h-4 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${(minutes / max) * 100}%` }} /><span className="absolute -top-1.5 -bottom-1.5 border-l-4 border-foreground" style={{ left: `${(target / max) * 100}%` }} /></span>
        <span className="shrink-0">{`${minutes} min`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{over ? `Develop ${minutes} min, ${minutes - target} min past the ${target} min target` : `Develop ${minutes} of ${target} min`}</p>
    </div>
  );
});
HairdresserDevelopRow.displayName = "HairdresserDevelopRow";

export { HairdresserDevelopRow };
