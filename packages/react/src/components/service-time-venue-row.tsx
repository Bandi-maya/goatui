"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ServiceTimeVenueRowProps extends Base {
  /** Service time text. */
  time: string;
  venue: string;
  /** Address text. */
  address?: string;
}

/** Service time and venue row. */
export const ServiceTimeVenueRow = React.forwardRef<HTMLDivElement, ServiceTimeVenueRowProps>(({ time, venue, address, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Service"}</p>
      <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{time}</p>
      <p className="m-0 break-words text-sm text-foreground">{venue}</p>
      {address && <p className="m-0 break-words text-xs text-muted-foreground">{address}</p>}
    </div>
  );
});
ServiceTimeVenueRow.displayName = "ServiceTimeVenueRow";
