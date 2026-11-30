"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface UnitWaitlistPositionRowProps extends Base {
  /** Unit size text. */
  unitSize: string;
  /** Place in the queue, starting at 1. */
  position: number;
}

/** Unit waitlist row. Says Next in line or Position N. */
export const UnitWaitlistPositionRow = React.forwardRef<HTMLDivElement, UnitWaitlistPositionRowProps>(({ unitSize, position, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? unitSize}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">Waitlist</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", position === 1 ? "bg-success/15" : "bg-muted")}>{position === 1 ? "Next in line" : `Position ${position}`}</span>
    </div>
  );
});
UnitWaitlistPositionRow.displayName = "UnitWaitlistPositionRow";
