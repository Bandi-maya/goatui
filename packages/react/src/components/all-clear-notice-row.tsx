"use client";

import * as React from "react";
import { cn } from "../lib/utils";
export interface AllClearNoticeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  area?: string;
  message?: string;
  issuedAt?: string;
}

/** All clear notice row: the danger has passed for an area and it is safe to return. */
export const AllClearNoticeRow = React.forwardRef<HTMLDivElement, AllClearNoticeRowProps>(function AllClearNoticeRow(
  { className, area = "Zone 14, Pine Ridge and Cedar Flats", message = "The evacuation order is lifted. It is safe to return. Watch for ash and hot spots.", issuedAt = "Issued 7:10 AM by the fire service", ...props }, ref
) {
  return (
    <div ref={ref} role="status" className={cn("w-full rounded-lg border border-success/40 bg-success/10 px-3 py-2.5", className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 break-words text-sm font-semibold text-success">{area}</p>
        <span className="shrink-0 text-xs font-bold uppercase tracking-wide text-success">All clear</span>
      </div>
      <p className="mt-1 break-words text-sm text-foreground">{message}</p>
      <p className="mt-1 break-words text-xs text-muted-foreground">{issuedAt}</p>
    </div>
  );
});
