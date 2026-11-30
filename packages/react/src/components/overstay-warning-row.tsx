"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface OverstayWarningRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  plate?: string;
  spot?: string;
  paidUntil?: string;
  overMinutes?: number;
  onExtend?: () => void;
}

/** Overstay warning row: vehicle past its paid time with an extend action. */
export const OverstayWarningRow = React.forwardRef<HTMLDivElement, OverstayWarningRowProps>(function OverstayWarningRow(
  {
    className,
    plate = "KA 03 NM 1188",
    spot = "B-22",
    paidUntil = "8:00 PM",
    overMinutes = 47,
    onExtend,
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2.5", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">
          {plate} <span className="font-normal text-muted-foreground">· spot {spot}</span>
        </p>
        <p className="break-words text-xs text-muted-foreground">
          Paid until {paidUntil} · <span className="font-medium tabular-nums text-destructive">{overMinutes} min over</span>
        </p>
      </div>
      <button
        type="button"
        onClick={onExtend}
        className={cn("shrink-0 rounded-md bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted", FOCUS_RING)}
      >
        Extend
      </button>
    </div>
  );
});
