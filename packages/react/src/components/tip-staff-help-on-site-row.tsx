"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface TipStaffHelpOnSiteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  staff?: string;
  note?: string;
  onDuty?: boolean;
}

/** Tip staff help on site row: the staff on the site floor and whether they are on duty. */
export const TipStaffHelpOnSiteRow = React.forwardRef<HTMLDivElement, TipStaffHelpOnSiteRowProps>(function TipStaffHelpOnSiteRow(
  { className, staff = "Site staff in orange jackets", note = "Ask at the weighbridge", onDuty = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{staff}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", onDuty ? "border-success/40 bg-success/10 text-success" : "border-warning/40 bg-warning/10 text-warning")}>{onDuty ? "On duty" : "Off duty"}</span>
    </div>
  );
});
