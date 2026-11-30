"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaddlelaunchOutRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Craft out on the water. */
  out: number;
  /** Craft in the fleet. */
  craft: number;
}


/** A craft out row. Ten cells filled in step with the share of the fleet out and a line in words (Out 9 of 24 craft, 38%). The share is rounded. Counts are props from the desk, nothing is advised. */
const PaddlelaunchOutRow = React.forwardRef<HTMLDivElement, PaddlelaunchOutRowProps>(({ out, craft, className, ...props }, ref) => {
  const pct = craft > 0 ? Math.min(100, Math.round((out / craft) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Out ${out} of ${craft} craft, ${pct}%`}</p>
    </div>
  );
});
PaddlelaunchOutRow.displayName = "PaddlelaunchOutRow";

export { PaddlelaunchOutRow };
