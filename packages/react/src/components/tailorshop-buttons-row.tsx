"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TailorshopButtonsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Buttons sewn on. */
  sewn: number;
  /** Buttons to sew on. */
  buttons: number;
}


/** A buttons row. A round button for each one to sew on, solid for one sewn and an outline for one waiting, and a line in words (Buttons 4 of 6 buttons sewn on). Counts are props from the bench, display only, nothing is advised. */
const TailorshopButtonsRow = React.forwardRef<HTMLDivElement, TailorshopButtonsRowProps>(({ sewn, buttons, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(buttons, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-7 items-center justify-center rounded-full border-2 border-foreground", i < sewn ? "bg-foreground" : "bg-card")}><span className={cn("block h-1 w-1 rounded-full", i < sewn ? "bg-background" : "bg-foreground")} /></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Buttons ${sewn} of ${buttons} buttons sewn on`}</p>
    </div>
  );
});
TailorshopButtonsRow.displayName = "TailorshopButtonsRow";

export { TailorshopButtonsRow };
