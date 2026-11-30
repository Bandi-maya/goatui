"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TableStatus = "free" | "seated" | "ordered" | "paying";

export interface TableStatusTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  table?: string;
  seats?: number;
  status?: TableStatus;
  elapsedMinutes?: number;
  server?: string;
}

const STATUS_META: Record<TableStatus, { label: string; tone: string; bar: string }> = {
  free: { label: "Free", tone: "text-muted-foreground", bar: "bg-muted" },
  seated: { label: "Seated", tone: "text-primary", bar: "bg-primary" },
  ordered: { label: "Ordered", tone: "text-warning", bar: "bg-warning" },
  paying: { label: "Paying", tone: "text-success", bar: "bg-success" },
};

/** Table status tile: floor-map tile with service state and elapsed time. */
export const TableStatusTile = React.forwardRef<HTMLDivElement, TableStatusTileProps>(function TableStatusTile(
  { className, table = "T12", seats = 4, status = "ordered", elapsedMinutes = 26, server = "Riya", ...props }, ref
) {
  const meta = STATUS_META[status];
  return (
    <div ref={ref} className={cn("w-full max-w-[150px] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-baseline justify-between gap-1">
        <p className="break-words text-sm font-bold text-foreground">{table}</p>
        <p className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{seats} seats</p>
      </div>
      <p className={cn("mt-1 text-xs font-medium", meta.tone)}>{meta.label}</p>
      <div className="mt-1.5 h-1 w-full rounded-full bg-muted" aria-hidden="true">
        <div className={cn("h-full rounded-full", meta.bar)} style={{ width: status === "free" ? "4%" : status === "seated" ? "33%" : status === "ordered" ? "66%" : "100%" }} />
      </div>
      <p className="mt-1.5 break-words text-[10px] tabular-nums text-muted-foreground">
        {status === "free" ? "Ready to bus" : <>{elapsedMinutes} min · {server}</>}
      </p>
    </div>
  );
});
