"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SaddleryPunchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Holes punched along the strap. */
  holes: number;
  /** The hole the buckle is set in, counted from 1. */
  set: number;
}


/** A strap punch row. A strap with a ring for each hole, the set hole solid and the rest outlined, and a line in words (Punch hole 4 of 9). Numbers are props from the counter, display only, nothing is advised. */
const SaddleryPunchRow = React.forwardRef<HTMLDivElement, SaddleryPunchRowProps>(({ holes, set, className, ...props }, ref) => {
  const total = Math.min(holes, 20);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex items-center justify-between gap-1 rounded-md border-2 border-foreground bg-card px-2 py-2 text-[10px] font-bold tabular-nums text-foreground">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("flex h-5 w-5 items-center justify-center rounded-full border-2 border-foreground", i + 1 === set ? "bg-foreground text-background" : "bg-card")}>{i + 1}</li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Punch hole ${set} of ${holes}`}</p>
    </div>
  );
});
SaddleryPunchRow.displayName = "SaddleryPunchRow";

export { SaddleryPunchRow };
