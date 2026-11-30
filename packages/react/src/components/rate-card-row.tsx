"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RateCardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  band?: string;
  price?: string;
  note?: string;
  highlighted?: boolean;
}

/** Rate card row: one pricing band of the lot's tariff. */
export const RateCardRow = React.forwardRef<HTMLDivElement, RateCardRowProps>(function RateCardRow(
  { className, band = "First 2 hours", price = "₹60", note = "₹40 every extra hour", highlighted = false, ...props }, ref
) {
  return (
    <div
      ref={ref}
      className={cn(
        "flex w-full items-center gap-3 border-b border-border py-2 last:border-0",
        highlighted && "rounded-md bg-primary/5 px-2 -mx-2 border-b-0",
        className
      )}
      {...props}
    >
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{band}</p>
        {note && <p className="break-words text-xs text-muted-foreground">{note}</p>}
      </div>
      <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{price}</p>
    </div>
  );
});
