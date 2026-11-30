"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PartyFitRowProps extends React.HTMLAttributes<HTMLDivElement> {
  partySize?: number;
  table?: string;
  seats?: number;
  status?: "free" | "seated" | "ordered" | "paying";
  note?: string;
}

const STATUS_TONE = {
  free: "text-success",
  seated: "text-primary",
  ordered: "text-warning",
  paying: "text-success",
} as const;

/** Party fit row: suggested table for a waiting party size. */
export const PartyFitRow = React.forwardRef<HTMLDivElement, PartyFitRowProps>(function PartyFitRow(
  { className, partySize = 5, table = "T12", seats = 6, status = "free", note = "Window bench; high chair available", ...props }, ref
) {
  const tight = seats - partySize <= 0;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-bold tabular-nums text-foreground" aria-hidden="true">
        {table}
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">
          {table} <span className="font-normal text-muted-foreground">· seats {seats}</span>
          {tight && <span className="ml-1.5 rounded-full bg-warning/10 px-1.5 py-0.5 text-[9px] font-medium text-warning">exact fit</span>}
        </p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <p className={cn("shrink-0 text-xs font-medium capitalize", STATUS_TONE[status])}>{status}</p>
    </div>
  );
});
