"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface QuarantineDayTileProps extends Base {
  /** Days in quarantine so far. */
  day: number;
  /** Planned length, default 14. */
  totalDays?: number;
  /** Fish name or group. */
  fish?: string;
}

/** Quarantine day tile. Says Day N of N, and Quarantine over when done. */
export const QuarantineDayTile = React.forwardRef<HTMLDivElement, QuarantineDayTileProps>(({ day, totalDays = 14, fish, className, label, ...props }, ref) => {
  const total = Math.max(1, totalDays);
  const d = Math.max(0, day);
  const done = d >= total;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "New fish quarantine"}</p>
      {fish && <p className="m-0 mt-1 break-words text-sm font-semibold text-foreground">{fish}</p>}
      <p className="m-0 mt-1 text-xl font-bold tabular-nums text-foreground">Day {Math.min(d, total)} of {total}</p>
      <div role="progressbar" aria-label="Quarantine progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(d, total)} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${(Math.min(d, total) / total) * 100}%` }} /></div>
      <p className="m-0 mt-1 text-xs text-muted-foreground">{done ? "Quarantine over" : `${total - d} ${total - d === 1 ? "day" : "days"} to go`}</p>
    </div>
  );
});
QuarantineDayTile.displayName = "QuarantineDayTile";
