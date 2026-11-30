"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BikehireFrameRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Frame sizes in stock. */
  sizes: BikehireSize[];
}

export interface BikehireSize {
  id: string;
  /** Size as written. */
  label: string;
  /** Bikes in stock for the size. */
  count: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A frame sizes row. One column per size with a height in step with its count and a line in words (S 4, M 6, L 4, 14 bikes). Counts are props from the kiosk, nothing is advised. */
const BikehireFrameRow = React.forwardRef<HTMLDivElement, BikehireFrameRowProps>(({ sizes, className, ...props }, ref) => {
  const total = sizes.reduce((a, s) => a + s.count, 0);
  const most = Math.max(...sizes.map((s) => s.count), 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-12 items-end gap-2">{sizes.map((s) => (<span key={s.id} className="flex-1 rounded-md border-2 border-foreground bg-foreground" style={{ height: `${Math.max(8, (s.count / most) * 100)}%` }} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${sizes.map((s) => `${s.label} ${s.count}`).join(", ")}, ${plural(total, "bike")}`}</p>
    </div>
  );
});
BikehireFrameRow.displayName = "BikehireFrameRow";

export { BikehireFrameRow };
