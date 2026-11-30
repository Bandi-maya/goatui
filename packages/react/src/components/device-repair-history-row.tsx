"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DeviceRepairHistoryRowProps extends Base {
  /** What was repaired, for example "Battery replaced". */
  repair: string;
  /** Date text. */
  date: string;
  /** Who did it, for example "This shop" or "Another shop". */
  by?: string;
}

/** Device repair history row with the repair, date and who did it. */
export const DeviceRepairHistoryRow = React.forwardRef<HTMLDivElement, DeviceRepairHistoryRowProps>(({ repair, date, by, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? repair}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{date}{by ? ` · ${by}` : ""}</p>
      </div>
    </div>
  );
});
DeviceRepairHistoryRow.displayName = "DeviceRepairHistoryRow";
