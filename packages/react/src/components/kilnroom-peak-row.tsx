"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnroomPeakRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Highest temperature reached. */
  peak: number;
  /** Temperature the firing aimed for. */
  target: number;
  /** Unit shown after each temperature. Defaults to C. */
  unit?: string;
}


/** A peak temperature row. A track with a solid mark at the target and a ring at the peak, and a legend that names both marks, and a line in words (Peak 1220 C of 1240 C target, or Peak 1245 C, 5 C over the 1240 C target). Numbers are props from the desk, nothing is advised. */
const KilnroomPeakRow = React.forwardRef<HTMLDivElement, KilnroomPeakRowProps>(({ peak, target, unit = "C", className, ...props }, ref) => {
  const hi = Math.max(peak, target) * 1.05;
  const pc = (v: number) => `${(v / hi) * 100}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="relative h-5 w-full"><span className="absolute inset-x-0 top-2 h-1 rounded-md bg-border" /><span className="absolute top-0 h-5 w-1 rounded-md bg-foreground" style={{ left: pc(target) }} /><span className="absolute top-0.5 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-foreground bg-card" style={{ left: pc(peak) }} /></div>
      <p aria-hidden className="mt-1 flex gap-3 text-xs font-semibold text-foreground"><span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded-full border-2 border-foreground" />peak</span><span className="inline-flex items-center gap-1"><span className="h-3 w-1 rounded-md bg-foreground" />target</span></p>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{peak > target ? `Peak ${peak} ${unit}, ${peak - target} ${unit} over the ${target} ${unit} target` : `Peak ${peak} ${unit} of ${target} ${unit} target`}</p>
    </div>
  );
});
KilnroomPeakRow.displayName = "KilnroomPeakRow";

export { KilnroomPeakRow };
