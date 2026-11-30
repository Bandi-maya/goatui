"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TuckshopCapsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Items the pupil has bought today. */
  bought: number;
  /** Items a pupil may buy in a day. */
  cap: number;
}


/** A pupil cap row. A pip for each item up to the cap, solid when bought and dashed when not, and a line in words (Caps 2 of 3 bought). The cap is a prop from the desk, nothing is advised. */
const TuckshopCapsRow = React.forwardRef<HTMLDivElement, TuckshopCapsRowProps>(({ bought, cap, className, ...props }, ref) => {
  const b = Math.min(bought, cap);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-2">{Array.from({ length: Math.min(cap, 12) }, (_, i) => (<span key={i} className={cn("h-6 w-6 rounded-full border-2 border-foreground", i < b ? "bg-foreground" : "border-dashed")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bought >= cap ? `Caps all ${cap} bought` : `Caps ${b} of ${cap} bought`}</p>
    </div>
  );
});
TuckshopCapsRow.displayName = "TuckshopCapsRow";

export { TuckshopCapsRow };
