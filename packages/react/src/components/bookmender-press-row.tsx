"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookmenderPressRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Press slots in use. */
  used: number;
  /** Slots in the press. */
  slots: number;
}


/** A press row. A press slot for each slot with a flat plate over it, solid for one in use and an outline for a free one, and a line in words (Press 3 of 6 in use). Counts are props from the bench, display only, nothing is advised. */
const BookmenderPressRow = React.forwardRef<HTMLDivElement, BookmenderPressRowProps>(({ used, slots, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap justify-around gap-2">{Array.from({ length: Math.min(slots, 10) }, (_, i) => (<li key={i} className="flex flex-col items-center gap-0.5"><span className="block h-1 w-9 rounded-sm bg-foreground" /><span className={cn("block h-6 w-8 rounded-sm border-2 border-foreground", i < used ? "bg-foreground" : "bg-card")} /></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Press ${used} of ${slots} in use`}</p>
    </div>
  );
});
BookmenderPressRow.displayName = "BookmenderPressRow";

export { BookmenderPressRow };
