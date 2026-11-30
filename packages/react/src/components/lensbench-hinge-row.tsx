"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LensbenchHingeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Angle the arm opens to, in degrees. */
  angle: number;
  /** Lowest angle the stall lists as in range. */
  minAngle: number;
  /** Highest angle the stall lists as in range. */
  maxAngle: number;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A hinge angle row. A small sketch of the front and one arm opened to the measured angle, and the result in words (Opens to 92 degrees, within the 85 to 100 range, or under, or over) with a mark. The frame turns to the warning token outside the range. The range is a prop from the stall, nothing is advised. */
const LensbenchHingeRow = React.forwardRef<HTMLDivElement, LensbenchHingeRowProps>(({ angle, minAngle, maxAngle, className, ...props }, ref) => {
  const out = angle < minAngle || angle > maxAngle;
  const rad = (Math.PI * Math.min(Math.max(angle, 0), 180)) / 180;
  const x = 14 + 40 * Math.cos(rad);
  const y = 6 + 40 * Math.sin(rad);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[out ? "warning" : "plain"], className)} {...props}>
      <svg aria-hidden viewBox="0 0 60 50" className="h-16 w-20 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M14 6H56" /><path d={`M14 6L${x.toFixed(1)} ${y.toFixed(1)}`} /><circle cx="14" cy="6" r="2.5" /></svg>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{out ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{`Opens to ${angle} degrees, ${angle < minAngle ? "under" : angle > maxAngle ? "over" : "within"} the ${minAngle} to ${maxAngle} range`}</p>
    </div>
  );
});
LensbenchHingeRow.displayName = "LensbenchHingeRow";

export { LensbenchHingeRow };
