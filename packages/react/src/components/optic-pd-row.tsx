"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OpticPdRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Distance pupil distance in millimetres. */
  far: number;
  /** Near pupil distance in millimetres. */
  near?: number;
  /** Right eye share in millimetres. */
  right?: number;
  /** Left eye share in millimetres. */
  left?: number;
  /** How and when it was measured, as written. */
  measured?: string;
}

/** A pupil distance row. Two circles joined by a line with the distance in large type, the near value and the right and left shares when given, and a line saying how it was measured. The numbers are the optician's and are written as given. */
const OpticPdRow = React.forwardRef<HTMLDivElement, OpticPdRowProps>(({ far, near, right, left, measured, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div className="flex items-center gap-4">
      <svg aria-hidden viewBox="0 0 80 24" className="h-8 w-24 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="14" cy="12" r="9" /><circle cx="66" cy="12" r="9" /><path d="M23 12h34" strokeDasharray="3 3" /></svg>
      <p className="text-2xl font-semibold text-foreground">{far} mm</p>
    </div>
    <dl className="mt-2 grid grid-cols-2 gap-x-3 text-xs">
      {near !== undefined && (<><dt className="text-muted-foreground">Near</dt><dd className="text-right font-semibold text-foreground">{near} mm</dd></>)}
      {right !== undefined && (<><dt className="text-muted-foreground">Right eye</dt><dd className="text-right font-semibold text-foreground">{right} mm</dd></>)}
      {left !== undefined && (<><dt className="text-muted-foreground">Left eye</dt><dd className="text-right font-semibold text-foreground">{left} mm</dd></>)}
    </dl>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{measured ?? `Distance ${far} mm`}</p>
  </div>
));
OpticPdRow.displayName = "OpticPdRow";

export { OpticPdRow };
