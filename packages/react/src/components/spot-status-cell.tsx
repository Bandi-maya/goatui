"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SpotStatus = "free" | "occupied" | "reserved" | "blocked";

export interface SpotStatusCellProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  spot?: string;
  status?: SpotStatus;
  detail?: string;
}

const STATUS_META: Record<SpotStatus, { label: string; tone: string; bar: string }> = {
  free: { label: "Free", tone: "text-success", bar: "bg-success" },
  occupied: { label: "Occupied", tone: "text-destructive", bar: "bg-destructive" },
  reserved: { label: "Reserved", tone: "text-warning", bar: "bg-warning" },
  blocked: { label: "Blocked", tone: "text-muted-foreground", bar: "bg-muted-foreground" },
};

/** Parking spot status cell: one numbered bay with its live state. */
export const SpotStatusCell = React.forwardRef<HTMLDivElement, SpotStatusCellProps>(function SpotStatusCell(
  { className, spot = "B-14", status = "occupied", detail = "KA 05 MJ 4412", ...props }, ref
) {
  const meta = STATUS_META[status];
  return (
    <div ref={ref} className={cn("w-24 rounded-lg border border-border bg-card p-2.5", className)} {...props}>
      <p className="break-words text-sm font-bold tabular-nums text-foreground">{spot}</p>
      <p className={cn("mt-0.5 text-[10px] font-medium", meta.tone)}>{meta.label}</p>
      {detail && <p className="mt-1 break-words text-[10px] leading-snug text-muted-foreground">{detail}</p>}
      <span className={cn("mt-1.5 block h-1 w-full rounded-full", meta.bar)} aria-hidden="true" />
    </div>
  );
});
