"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PottingbenchSizeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Pot width now in centimetres. */
  fromCm: number;
  /** Pot width after the move in centimetres. */
  toCm: number;
}

const num = (n: number) => Number(n.toFixed(2));

/** A pot size row. Two pots drawn to scale, the old one dashed inside the new one, and a line in words (Pot 12 cm to 15 cm, 3 cm up, or Pot 15 cm to 12 cm, 3 cm down). Sizes are props from the bench, nothing is advised. */
const PottingbenchSizeRow = React.forwardRef<HTMLDivElement, PottingbenchSizeRowProps>(({ fromCm, toCm, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="flex items-end gap-3"><span className="block rounded-md border-2 border-dashed border-foreground bg-card" style={{ width: `${Math.min(fromCm * 4, 140)}px`, height: `${Math.min(fromCm * 4, 140)}px` }} /><span className="block rounded-md border-2 border-foreground bg-muted" style={{ width: `${Math.min(toCm * 4, 140)}px`, height: `${Math.min(toCm * 4, 140)}px` }} /></div>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Pot ${num(fromCm)} cm to ${num(toCm)} cm, ${num(Math.abs(toCm - fromCm))} cm ${toCm >= fromCm ? "up" : "down"}`}</p>
  </div>
));
PottingbenchSizeRow.displayName = "PottingbenchSizeRow";

export { PottingbenchSizeRow };
