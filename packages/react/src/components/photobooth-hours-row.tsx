"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PhotoboothHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Hours of the hire used so far. */
  used: number;
  /** Hours booked. */
  booked: number;
}


/** A hire hours row. A block for each hour, solid when used and an outline when not, a heavy outline on any extra hour past the booking, and a line in words (Hours 3 of 4 used). Hours are props from the desk, nothing is advised. */
const PhotoboothHoursRow = React.forwardRef<HTMLDivElement, PhotoboothHoursRowProps>(({ used, booked, className, ...props }, ref) => {
  const total = Math.min(Math.max(used, booked), 16);
  const extra = Math.max(0, used - booked);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", extra > 0 ? "border-warning" : "border-border", className)} {...props}>
      <ol aria-hidden className="flex gap-1">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("h-6 flex-1 rounded-md border-2 border-foreground", i < used ? "bg-foreground" : "bg-card", i >= booked && "border-4")} />))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{extra > 0 ? `Hours ${used} used, ${extra} past the ${booked} booked` : `Hours ${used} of ${booked} used`}</p>
    </div>
  );
});
PhotoboothHoursRow.displayName = "PhotoboothHoursRow";

export { PhotoboothHoursRow };
