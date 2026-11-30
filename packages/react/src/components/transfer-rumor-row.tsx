"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TransferRumorRowProps extends React.HTMLAttributes<HTMLDivElement> {
  player?: string;
  fromClub?: string;
  toClub?: string;
  fee?: string;
  /** Reliability 0-100 from the rumour aggregator. */
  reliability?: number;
  source?: string;
}

/** Transfer rumour row: player, clubs, fee and reliability meter. */
export const TransferRumorRow = React.forwardRef<HTMLDivElement, TransferRumorRowProps>(function TransferRumorRow(
  {
    className,
    player = "Theo Bianchi",
    fromClub = "Harbor United",
    toClub = "FC Meridian",
    fee = "€38m",
    reliability = 64,
    source = "Tavern Talk",
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <p className="break-words text-sm font-medium text-foreground">{player}</p>
          <p className="break-words text-xs text-muted-foreground">
            {fromClub} <span aria-hidden="true">&rarr;</span> <span className="text-foreground">{toClub}</span> · {fee}
          </p>
        </div>
        <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{reliability}%</span>
      </div>
      <div
        className="mt-1.5 h-1.5 w-full rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={reliability}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Rumour reliability ${reliability} percent`}
      >
        <div
          className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", reliability >= 70 ? "bg-success" : reliability >= 40 ? "bg-warning" : "bg-muted-foreground/50")}
          style={{ width: `${reliability}%` }}
        />
      </div>
      <p className="mt-1 break-words text-[10px] text-muted-foreground">Source: {source} · reliability by track record</p>
    </div>
  );
});
