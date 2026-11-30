"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface VendorSetupTimeSlotRowProps extends Base {
  vendor: string;
  /** Slot text, for example "6:30 to 7:00 am". */
  slotTime: string;
  checkedIn: boolean;
  onCheckIn?: () => void;
}

/** Vendor setup slot row. Says Checked in or shows a Check in button. */
export const VendorSetupTimeSlotRow = React.forwardRef<HTMLDivElement, VendorSetupTimeSlotRowProps>(({ vendor, slotTime, checkedIn, onCheckIn, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? vendor}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{slotTime}</p>
      </div>
      {checkedIn ? <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-success/15">Checked in</span> : <button type="button" onClick={onCheckIn} aria-label={`Check in ${vendor}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Check in</button>}
    </div>
  );
});
VendorSetupTimeSlotRow.displayName = "VendorSetupTimeSlotRow";
