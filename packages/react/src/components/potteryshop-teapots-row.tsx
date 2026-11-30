"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PotteryshopTeapotsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Teapots with a lid that fits. */
  matched: number;
  /** Teapots in stock. */
  teapots: number;
}


/** A teapot lids row. A pot mark for each teapot with a bar on top for the lid, solid when the lid is matched and left off when not, and a line in words (Teapots 5 of 8 lids matched). Counts are props from the counter, display only, nothing is advised. */
const PotteryshopTeapotsRow = React.forwardRef<HTMLDivElement, PotteryshopTeapotsRowProps>(({ matched, teapots, className, ...props }, ref) => {
  const total = Math.min(teapots, 16);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-2">{Array.from({ length: total }, (_, i) => (<li key={i} className="flex w-8 flex-col items-center gap-0.5"><span className={cn("block h-1.5 w-4 rounded-full border-2 border-foreground", i < matched ? "bg-foreground" : "border-transparent bg-transparent")} /><span className="block h-5 w-8 rounded-b-full rounded-t-md border-2 border-foreground bg-card" /></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Teapots ${matched} of ${teapots} lids matched`}</p>
    </div>
  );
});
PotteryshopTeapotsRow.displayName = "PotteryshopTeapotsRow";

export { PotteryshopTeapotsRow };
