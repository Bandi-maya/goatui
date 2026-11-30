"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Initials, cardShell } from "../lib/game-utils";

export interface PlayerStat {
  label: string;
  value: string;
}

export interface PlayerStatCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  name: string;
  level: number;
  /** For example "Diamond II". */
  rank?: string;
  stats: readonly PlayerStat[];
}

/** A player profile with level, rank and a grid of stats. */
const PlayerStatCard = React.forwardRef<HTMLDivElement, PlayerStatCardProps>(({ name, level, rank, stats, className, ...props }, ref) => (
  <div ref={ref} className={cn(cardShell, "max-w-[340px]", className)} {...props}>
    <div className="flex items-center gap-3">
      <Initials name={name} />
      <div className="min-w-0"><strong className="block truncate text-sm">{name}</strong><span className="text-xs text-muted-foreground">Level {level}{rank ? ` · ${rank}` : ""}</span></div>
    </div>
    <dl className="mt-3 grid grid-cols-3 gap-2">
      {stats.map((s) => <div key={s.label} className="rounded-xl bg-secondary p-2 text-center"><dt className="text-[11px] text-muted-foreground">{s.label}</dt><dd className="text-base font-bold tabular-nums">{s.value}</dd></div>)}
    </dl>
  </div>
));
PlayerStatCard.displayName = "PlayerStatCard";

export { PlayerStatCard };
