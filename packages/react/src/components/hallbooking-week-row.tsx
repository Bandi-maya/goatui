"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HallbookingWeekRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Whether the hall is booked, Monday first, seven entries. */
  booked: boolean[];
}

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

/** A week booked row. Seven day cells from Monday, each with its letter, filled when booked and dashed when free, and a line in words (Booked 4 of 7 days, 3 free). States are props from the desk, nothing is advised. */
const HallbookingWeekRow = React.forwardRef<HTMLDivElement, HallbookingWeekRowProps>(({ booked, className, ...props }, ref) => {
  const n = booked.filter(Boolean).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="grid grid-cols-7 gap-1">{DAYS.map((d, i) => (<span key={i} className={cn("inline-flex h-8 items-center justify-center rounded-md border-2 border-foreground text-xs font-bold", booked[i] ? "bg-foreground text-card" : "border-dashed text-foreground")}>{d}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Booked ${n} of 7 days, ${7 - n} free`}</p>
    </div>
  );
});
HallbookingWeekRow.displayName = "HallbookingWeekRow";

export { HallbookingWeekRow };
