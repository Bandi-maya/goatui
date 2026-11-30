"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface HousemateWelcomePackRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  housemate?: string;
  contents?: string;
  given?: boolean;
}

/** Housemate welcome pack row: a new housemate with what is in their pack and whether it has been given. */
export const HousemateWelcomePackRow = React.forwardRef<HTMLDivElement, HousemateWelcomePackRowProps>(function HousemateWelcomePackRow(
  { className, housemate = "Rohan, moving in Mon 8 Dec", contents = "Keys, bin calendar and house contacts sheet", given = false, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{housemate}</p>
        <p className="break-words text-xs text-muted-foreground">{contents}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", given ? "border-success/40 bg-success/10 text-success" : "border-border bg-muted text-muted-foreground")}>{given ? "Given" : "To give"}</span>
    </div>
  );
});
