"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SewfixStitchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stitch length now in millimetres. */
  lengthMm: number;
  /** Longest stitch the machine sets in millimetres. */
  maxMm: number;
}

const num = (n: number) => Number(n.toFixed(2));

/** A stitch length row. Ten upright marks filled in step with the length against the longest stitch and a line in words (Stitch 2.5 mm of 5 mm longest, 50%). Lengths are props from the bench, nothing is advised. */
const SewfixStitchRow = React.forwardRef<HTMLDivElement, SewfixStitchRowProps>(({ lengthMm, maxMm, className, ...props }, ref) => {
  const pct = maxMm > 0 ? Math.min(100, Math.round((lengthMm / maxMm) * 100)) : 0;
  const n = Math.round(pct / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-end gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("w-full rounded-md border-2 border-foreground", i < n ? "bg-foreground" : "bg-card")} style={{ height: `${10 + i * 2}px` }} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Stitch ${num(lengthMm)} mm of ${num(maxMm)} mm longest, ${pct}%`}</p>
    </div>
  );
});
SewfixStitchRow.displayName = "SewfixStitchRow";

export { SewfixStitchRow };
