"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MouldlineCutRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Outer width of the frame in centimetres. */
  outerW: number;
  /** Outer height of the frame in centimetres. */
  outerH: number;
  /** Visible face width of the moulding in centimetres. */
  faceCm: number;
  /** Length of one stick in metres. */
  stickM: number;
}

const num = (n: number) => Number(n.toFixed(2));
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A moulding length row. One segment per stick, the last filled to the share used, and a line in words (2.28 m of moulding, 3 sticks of 1 m). The length is the perimeter plus one face width at each of the eight mitre points. Sizes are props from the counter, nothing is cut or ordered. */
const MouldlineCutRow = React.forwardRef<HTMLDivElement, MouldlineCutRowProps>(({ outerW, outerH, faceCm, stickM, className, ...props }, ref) => {
  const cm = 2 * (outerW + outerH) + 8 * faceCm;
  const per = stickM * 100;
  const sticks = Math.max(1, Math.ceil(cm / per));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: sticks }, (_, i) => { const share = Math.min(1, Math.max(0, (cm - i * per) / per)); return <span key={i} className="h-4 flex-1 overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="block h-full bg-foreground" style={{ width: `${share * 100}%` }} /></span>; })}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${num(cm / 100)} m of moulding, ${plural(sticks, "stick")} of ${stickM} m`}</p>
    </div>
  );
});
MouldlineCutRow.displayName = "MouldlineCutRow";

export { MouldlineCutRow };
