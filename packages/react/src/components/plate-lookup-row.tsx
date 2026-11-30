"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlateLookupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  plate?: string;
  vehicle?: string;
  spot?: string;
  parkedSince?: string;
  permit?: string;
}

/** Plate lookup result row: where a plate is parked and since when. */
export const PlateLookupRow = React.forwardRef<HTMLDivElement, PlateLookupRowProps>(function PlateLookupRow(
  {
    className,
    plate = "KA 05 MJ 4412",
    vehicle = "White SUV",
    spot = "B-14, Basement 1",
    parkedSince = "7:42 PM",
    permit = "Guest parking",
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="shrink-0 rounded-md border border-border bg-muted px-2 py-1 text-xs font-bold tabular-nums text-foreground">
        {plate}
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{vehicle} <span className="font-normal text-muted-foreground">· {spot}</span></p>
        <p className="break-words text-xs text-muted-foreground">Parked since {parkedSince} · {permit}</p>
      </div>
    </div>
  );
});
