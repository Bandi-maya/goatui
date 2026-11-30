"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DownloadCountTrendTileProps extends Base {
  /** Downloads in the period. */
  downloads: number;
  /** Change against the last period, in percent. Negative for a drop. */
  changePercent: number;
  /** Period text. Default "last 7 days". */
  period?: string;
}

/** Download count trend tile. Says Up, Down or Flat with the percent. */
export const DownloadCountTrendTile = React.forwardRef<HTMLDivElement, DownloadCountTrendTileProps>(({ downloads, changePercent, period = "last 7 days", className, label, ...props }, ref) => {
  const trend = changePercent > 0 ? `Up ${changePercent}%` : changePercent < 0 ? `Down ${Math.abs(changePercent)}%` : "Flat";
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Downloads"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{downloads.toLocaleString("en-US")}</p>
      <p className={cn("m-0 text-xs font-semibold tabular-nums", changePercent > 0 ? "text-success" : changePercent < 0 ? "text-destructive" : "text-muted-foreground")}>{trend} <span className="font-normal text-muted-foreground">{period}</span></p>
    </div>
  );
});
DownloadCountTrendTile.displayName = "DownloadCountTrendTile";
