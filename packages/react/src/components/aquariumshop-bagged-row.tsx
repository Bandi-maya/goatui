"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AquariumshopBaggedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Minutes the fish have been in the bag. */
  minutes: number;
  /** Limit in minutes, set by the parent. */
  limit: number;
}


/** A time in the bag row. A bar filled to the minutes against the limit with a tall mark at the limit, and a line in words (Bagged 25 of 60 minutes). Minutes are props from the counter, display only, nothing is advised. */
const AquariumshopBaggedRow = React.forwardRef<HTMLDivElement, AquariumshopBaggedRowProps>(({ minutes, limit, className, ...props }, ref) => {
  const max = Math.max(minutes, limit, 1) * 1.15;
  const past = minutes > limit;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", past ? "border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground">
        <span className="relative h-4 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${(minutes / max) * 100}%` }} /><span className="absolute -bottom-1.5 -top-1.5 border-l-4 border-foreground" style={{ left: `${(limit / max) * 100}%` }} /></span>
        <span className="shrink-0">{`${minutes} min`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{past ? `Bagged ${minutes} minutes, ${minutes - limit} past the ${limit} limit` : `Bagged ${minutes} of ${limit} minutes`}</p>
    </div>
  );
});
AquariumshopBaggedRow.displayName = "AquariumshopBaggedRow";

export { AquariumshopBaggedRow };
