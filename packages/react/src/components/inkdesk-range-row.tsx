"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkdeskRangeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fewest hours the artist expects. */
  minH: number;
  /** Most hours the artist expects. */
  maxH: number;
  /** Price for one hour. */
  rate: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A price range row. A bar solid up to the fewest hours and dashed up to the most, a low and a high price, and a line in words (3 to 4 h at $120.00 an h, $360.00 to $480.00, or one figure when both ends match). Hours and rate are props from the artist, nothing is quoted or charged. */
const InkdeskRangeRow = React.forwardRef<HTMLDivElement, InkdeskRangeRowProps>(({ minH, maxH, rate, currency = "$", className, ...props }, ref) => {
  const same = minH === maxH;
  const lo = money(minH * rate, currency);
  const hi = money(maxH * rate, currency);
  const top = Math.max(maxH, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-3 w-full gap-0.5"><span className="h-full rounded-md border-2 border-foreground bg-foreground" style={{ width: `${(minH / top) * 100}%` }} />{same ? null : <span className="h-full flex-1 rounded-md border-2 border-dashed border-foreground bg-card" />}</div>
      <div className="mt-2 flex justify-between text-sm font-semibold text-foreground"><span>{`Low ${lo}`}</span>{same ? null : <span>{`High ${hi}`}</span>}</div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{same ? `${minH} h at ${money(rate, currency)} an h, ${lo}` : `${minH} to ${maxH} h at ${money(rate, currency)} an h, ${lo} to ${hi}`}</p>
    </div>
  );
});
InkdeskRangeRow.displayName = "InkdeskRangeRow";

export { InkdeskRangeRow };
