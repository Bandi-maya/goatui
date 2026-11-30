"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MouldlineGapRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Gaps between the pictures in a group, in centimetres. */
  gaps: number[];
  /** Gap the layout aims for in centimetres. */
  target: number;
  /** How far a gap may be from the target in centimetres. Defaults to 0.5. */
  tolCm?: number;
}


/** A gallery gaps row. A strip of frames with the gaps drawn in proportion, a mark under each gap that is off the target, and a line in words (Gaps 5, 6, 8 cm, target 6 cm, 2 off target, or all on the target). Gaps and target are props from the layout, nothing is hung. */
const MouldlineGapRow = React.forwardRef<HTMLDivElement, MouldlineGapRowProps>(({ gaps, target, tolCm = 0.5, className, ...props }, ref) => {
  const off = gaps.filter((g) => Math.abs(g - target) > tolCm).length;
  const list = gaps.join(", ");
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-end">
        <span className="h-10 w-8 rounded-md border-2 border-foreground bg-card" />
        {gaps.map((g, i) => { const o = Math.abs(g - target) > tolCm; return (<React.Fragment key={i}><span className="flex flex-col items-center" style={{ width: `${g * 8}px` }}><span className="text-xs font-semibold text-foreground">{o ? "x" : ""}</span><span className={cn("h-0.5 w-full", o ? "bg-foreground" : "bg-border")} /></span><span className="h-10 w-8 rounded-md border-2 border-foreground bg-card" /></React.Fragment>); })}
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{off === 0 ? `Gaps ${list} cm, all on the ${target} cm target` : `Gaps ${list} cm, target ${target} cm, ${off} off target`}</p>
    </div>
  );
});
MouldlineGapRow.displayName = "MouldlineGapRow";

export { MouldlineGapRow };
