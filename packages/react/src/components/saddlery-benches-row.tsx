"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SaddleryBenchesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Workbench slots with whether each is booked. */
  slots: SaddleryBench[];
}

export interface SaddleryBench {
  id: string;
  /** Slot as written, such as 9 am. */
  label: string;
  /** True when the slot is booked. */
  booked: boolean;
}

/** A workbench slots row. A tile for each slot with its time and the word booked or free, solid when booked and an outline when free, and a line in words (Benches 3 of 5 slots booked). States are props from the counter, display only, nothing is advised. */
const SaddleryBenchesRow = React.forwardRef<HTMLDivElement, SaddleryBenchesRowProps>(({ slots, className, ...props }, ref) => {
  const n = slots.filter((s) => s.booked).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-5 gap-1.5 text-xs font-bold">{slots.map((s) => (<li key={s.id} className={cn("flex flex-col items-center rounded-md border-2 border-foreground py-1.5", s.booked ? "bg-foreground text-background" : "bg-card text-foreground")}><span>{s.label}</span><span className="text-[10px] font-semibold">{s.booked ? "booked" : "free"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{slots.length === 0 ? "Benches none listed" : `Benches ${n} of ${slots.length} slots booked`}</p>
    </div>
  );
});
SaddleryBenchesRow.displayName = "SaddleryBenchesRow";

export { SaddleryBenchesRow };
