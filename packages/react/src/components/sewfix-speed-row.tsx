"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SewfixSpeedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stitches a minute now. */
  spm: number;
  /** Most stitches a minute the machine lists. */
  maxSpm: number;
}


/** A machine speed row. Ten round cells filled in step with the speed against the listed top speed and a line in words (Speed 600 of 1000 stitches a minute, 60%). Speeds are props from the bench, nothing is advised. */
const SewfixSpeedRow = React.forwardRef<HTMLDivElement, SewfixSpeedRowProps>(({ spm, maxSpm, className, ...props }, ref) => {
  const pct = maxSpm > 0 ? Math.min(100, Math.round((spm / maxSpm) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-4 flex-1 rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Speed ${spm} of ${maxSpm} stitches a minute, ${pct}%`}</p>
    </div>
  );
});
SewfixSpeedRow.displayName = "SewfixSpeedRow";

export { SewfixSpeedRow };
