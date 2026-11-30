"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TicketboothRideRestraintRowProps extends Base {
  /** Ride restraint text, as given. */
  restraint: string;
  /** Whether inspected. */
  inspected: boolean;
}

/** Ride restraint row. Says Inspected or Not inspected. */
export const TicketboothRideRestraintRow = React.forwardRef<HTMLDivElement, TicketboothRideRestraintRowProps>(({ restraint, inspected, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Ride restraint"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{restraint}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", inspected ? "bg-success/15" : "bg-muted")}>{inspected ? "Inspected" : "Not inspected"}</span>
    </div>
  );
});
TicketboothRideRestraintRow.displayName = "TicketboothRideRestraintRow";
