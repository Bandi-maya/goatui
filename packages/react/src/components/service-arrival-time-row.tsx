"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ServiceArrivalTimeRowProps extends Base {
  /** Arrive by text. */
  arriveBy: string;
  /** Start time text. */
  startsAt: string;
}

/** Service arrival row. Shows the arrive by time and the start time. */
export const ServiceArrivalTimeRow = React.forwardRef<HTMLDivElement, ServiceArrivalTimeRowProps>(({ arriveBy, startsAt, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Please arrive by"}</p>
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{arriveBy}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", "bg-muted")}>Starts {startsAt}</span>
    </div>
  );
});
ServiceArrivalTimeRow.displayName = "ServiceArrivalTimeRow";
