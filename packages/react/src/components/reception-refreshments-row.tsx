"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ReceptionRefreshmentsRowProps extends Base {
  /** Venue text. */
  venue: string;
  /** Time text. */
  time: string;
  /** Refreshments text. */
  refreshments?: string;
}

/** Reception and refreshments row. */
export const ReceptionRefreshmentsRow = React.forwardRef<HTMLDivElement, ReceptionRefreshmentsRowProps>(({ venue, time, refreshments, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? venue}</p>
        {refreshments && <p className="m-0 break-words text-xs text-muted-foreground">{refreshments}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", "bg-muted")}>{time}</span>
    </div>
  );
});
ReceptionRefreshmentsRow.displayName = "ReceptionRefreshmentsRow";
