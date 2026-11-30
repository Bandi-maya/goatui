"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SaddleryConsignmentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items listed for sale on consignment. */
  listed: number;
  /** Items sold. */
  sold: number;
  /** Items collected by their owner. */
  collected: number;
}


/** A consignment row. Three tiles joined by chevrons, listed as an outline, sold solid and collected with a heavy outline, each with a count and its word, and a line in words (Consignment 6 listed, 3 sold, 2 collected). Counts are props from the counter, display only, nothing is advised. */
const SaddleryConsignmentRow = React.forwardRef<HTMLDivElement, SaddleryConsignmentRowProps>(({ listed, sold, collected, className, ...props }, ref) => {
  const CH = (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4l6 6-6 6" /></svg>);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-1.5 text-xs font-bold tabular-nums">
        <span className="flex flex-1 flex-col items-center rounded-md border-2 border-foreground bg-card py-2 text-foreground"><span className="text-base">{listed}</span><span className="font-semibold">listed</span></span>{CH}
        <span className="flex flex-1 flex-col items-center rounded-md border-2 border-foreground bg-foreground py-2 text-background"><span className="text-base">{sold}</span><span className="font-semibold">sold</span></span>{CH}
        <span className="flex flex-1 flex-col items-center rounded-md border-4 border-foreground bg-card py-2 text-foreground"><span className="text-base">{collected}</span><span className="font-semibold">collected</span></span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Consignment ${listed} listed, ${sold} sold, ${collected} collected`}</p>
    </div>
  );
});
SaddleryConsignmentRow.displayName = "SaddleryConsignmentRow";

export { SaddleryConsignmentRow };
