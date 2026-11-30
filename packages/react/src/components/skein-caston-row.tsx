"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkeinCastOnRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Width wanted in centimetres. */
  widthCm: number;
  /** Stitches over 10 cm from the swatch. */
  stitchesPer10: number;
  /** Stitch multiple the pattern needs, defaults to 1. */
  multiple?: number;
}


/** A cast on count row. The exact count from the width and the gauge, the count rounded to the stitch multiple, and the result in words (Cast on 112, 50 cm at 22 per 10 cm, multiple of 4). The arithmetic is shown from props, nothing is advised. */
const SkeinCastOnRow = React.forwardRef<HTMLDivElement, SkeinCastOnRowProps>(({ widthCm, stitchesPer10, multiple = 1, className, ...props }, ref) => {
  const m = Math.max(1, multiple);
  const exact = (widthCm * stitchesPer10) / 10;
  const cast = Math.max(m, Math.round(exact / m) * m);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p className="text-xs text-foreground">Exact count <span className="font-semibold">{Number(exact.toFixed(1))}</span>, rounded to <span className="font-semibold">{cast}</span></p>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Cast on ${cast}, ${widthCm} cm at ${stitchesPer10} per 10 cm${m > 1 ? `, multiple of ${m}` : ""}`}</p>
    </div>
  );
});
SkeinCastOnRow.displayName = "SkeinCastOnRow";

export { SkeinCastOnRow };
