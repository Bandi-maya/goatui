"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PiercingAgeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Client age as written on their ID. */
  age: number;
  /** Minimum age for the piercing, set by the parent. */
  minimum: number;
}


/** A client age row. A bar filled to the age with a tall mark at the minimum age, and a line in words (Age 17, minimum 16, at or above minimum). Ages are props from the desk, display only, nothing is advised. */
const PiercingAgeRow = React.forwardRef<HTMLDivElement, PiercingAgeRowProps>(({ age, minimum, className, ...props }, ref) => {
  const max = Math.max(age, minimum) * 1.25 || 1;
  const ok = age >= minimum;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", ok ? "border-border" : "border-warning", className)} {...props}>
      <div aria-hidden className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground">
        <span className="relative h-4 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${(age / max) * 100}%` }} /><span className="absolute -top-1.5 -bottom-1.5 border-l-4 border-foreground" style={{ left: `${(minimum / max) * 100}%` }} /></span>
        <span className="shrink-0">{age}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Age ${age}, minimum ${minimum}, ${ok ? "at or above minimum" : "below minimum"}`}</p>
    </div>
  );
});
PiercingAgeRow.displayName = "PiercingAgeRow";

export { PiercingAgeRow };
