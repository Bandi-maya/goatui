"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrienteerEntriesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Entries made before the day. */
  pre: number;
  /** Entries made on the day. */
  onDay: number;
}


/** An entries row. A two part bar with a solid block for the pre-entered and a dashed block for the on the day, and a line in words (Entries 48 pre-entered, 12 on the day, 60 in all). Counts are props from the tent, nothing is advised. */
const OrienteerEntriesRow = React.forwardRef<HTMLDivElement, OrienteerEntriesRowProps>(({ pre, onDay, className, ...props }, ref) => {
  const total = pre + onDay;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-5 w-full gap-0.5"><span className="rounded-md bg-foreground" style={{ flexGrow: Math.max(pre, 0.001) }} /><span className="rounded-md border-2 border-dashed border-foreground" style={{ flexGrow: Math.max(onDay, 0.001) }} /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Entries ${pre} pre-entered, ${onDay} on the day, ${total} in all`}</p>
    </div>
  );
});
OrienteerEntriesRow.displayName = "OrienteerEntriesRow";

export { OrienteerEntriesRow };
