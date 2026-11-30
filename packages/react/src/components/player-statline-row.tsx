"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlayerStatlineRowProps extends React.HTMLAttributes<HTMLDivElement> {
  player?: string;
  agent?: string;
  kills?: number;
  deaths?: number;
  assists?: number;
  /** Average combat score. */
  acs?: number;
  won?: boolean;
}

/** Player stat line row: K/D/A and ACS with win/loss tone. */
export const PlayerStatlineRow = React.forwardRef<HTMLDivElement, PlayerStatlineRowProps>(function PlayerStatlineRow(
  { className, player = "TenZ", agent = "Jett", kills = 21, deaths = 14, assists = 6, acs = 268, won = true, ...props }, ref
) {
  const kd = deaths > 0 ? (kills / deaths).toFixed(2) : String(kills);
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span aria-hidden className={cn("h-8 w-1 shrink-0 rounded-full", won ? "bg-success" : "bg-destructive")} />
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{player}</p>
        <p className="break-words text-xs text-muted-foreground">{agent}</p>
      </div>
      <div className="flex shrink-0 items-baseline gap-1 text-sm tabular-nums">
        <span className="font-semibold text-foreground">{kills}</span>
        <span className="text-muted-foreground">/</span>
        <span className="text-muted-foreground">{deaths}</span>
        <span className="text-muted-foreground">/</span>
        <span className="text-muted-foreground">{assists}</span>
      </div>
      <div className="w-16 shrink-0 text-right">
        <p className="text-sm font-semibold tabular-nums text-foreground">{acs}</p>
        <p className="text-[9px] uppercase text-muted-foreground">ACS</p>
      </div>
      <span className="sr-only">{won ? "Won" : "Lost"}, K/D {kd}</span>
    </div>
  );
});
