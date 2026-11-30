"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AquariumshopDueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Days of the week with boxes due. */
  days: AquariumshopDay[];
}

export interface AquariumshopDay {
  id: string;
  /** Day as written, such as Tue. */
  label: string;
  /** Boxes due. */
  boxes: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A deliveries due row. A stack of boxes for each day with the day label under it, and a line in words (Due 5 boxes over 3 days). Counts are props from the counter, display only, nothing is advised. */
const AquariumshopDueRow = React.forwardRef<HTMLDivElement, AquariumshopDueRowProps>(({ days, className, ...props }, ref) => {
  const total = days.reduce((a, d) => a + d.boxes, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-4 text-xs font-bold text-foreground">{days.map((d) => (<li key={d.id} className="flex flex-col items-center gap-1"><span className="flex min-h-[3rem] flex-col-reverse gap-0.5">{Array.from({ length: Math.min(d.boxes, 8) }, (_, i) => (<span key={i} className="h-3 w-9 rounded-md border-2 border-foreground bg-foreground" />))}</span><span>{d.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{days.length === 0 ? "Due none this week" : `Due ${plural(total, "box").replace("boxs", "boxes")} over ${plural(days.length, "day")}`}</p>
    </div>
  );
});
AquariumshopDueRow.displayName = "AquariumshopDueRow";

export { AquariumshopDueRow };
