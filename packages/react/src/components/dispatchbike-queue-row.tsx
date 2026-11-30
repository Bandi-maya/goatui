"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DispatchbikeQueueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes each waiting job has been open. */
  ages: number[];
  /** Minutes after which a waiting job counts as old. */
  limitMin: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A waiting jobs row. One bar per job sized by its age with a dashed outline when past the limit, and a line in words (4 jobs waiting, 1 past the 10 min limit, oldest 14 min, or No jobs waiting). Ages and limit are props from the desk, nothing is dispatched. */
const DispatchbikeQueueRow = React.forwardRef<HTMLDivElement, DispatchbikeQueueRowProps>(({ ages, limitMin, className, ...props }, ref) => {
  const old = ages.filter((a) => a > limitMin).length;
  const top = Math.max(...ages, limitMin, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-col gap-1">{ages.map((a, i) => (<span key={i} className={cn("h-3 rounded-md border-2 border-foreground", a > limitMin ? "border-dashed bg-card" : "bg-foreground")} style={{ width: `${(a / top) * 100}%`, minWidth: "0.25rem" }} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{ages.length === 0 ? "No jobs waiting" : `${plural(ages.length, "job")} waiting, ${old} past the ${limitMin} min limit, oldest ${Math.max(...ages)} min`}</p>
    </div>
  );
});
DispatchbikeQueueRow.displayName = "DispatchbikeQueueRow";

export { DispatchbikeQueueRow };
