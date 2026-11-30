"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MouldlineGlassRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Glass width in centimetres. */
  widthCm: number;
  /** Glass height in centimetres. */
  heightCm: number;
  /** Price for one square metre. */
  rate: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const num = (n: number) => Number(n.toFixed(2));

/** A glass area row. A pane drawn in proportion and a line in words (Glass 45 x 55 cm, 0.25 m2, $30.69). The area is the width times the height and the price is the area times the rate. Sizes and rate are props from the counter, nothing is cut or charged. */
const MouldlineGlassRow = React.forwardRef<HTMLDivElement, MouldlineGlassRowProps>(({ widthCm, heightCm, rate, currency = "$", className, ...props }, ref) => {
  const area = widthCm * heightCm / 10000;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="w-24 rounded-md border-2 border-foreground bg-muted" style={{ aspectRatio: `${widthCm} / ${heightCm}` }} />
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Glass ${widthCm} x ${heightCm} cm, ${num(area)} m2, ${money(area * rate, currency)}`}</p>
    </div>
  );
});
MouldlineGlassRow.displayName = "MouldlineGlassRow";

export { MouldlineGlassRow };
