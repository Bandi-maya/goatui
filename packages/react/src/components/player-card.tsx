"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { Initials } from "../lib/initials";

export interface PlayerStat { label: string; value: string | number }
export interface PlayerCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  handle?: string;
  avatarSrc?: string;
  level: number;
  /** Rank title such as "Gold II". */
  rank?: string;
  stats?: readonly PlayerStat[];
  /** Online state. Shown as text as well as a dot. */
  status?: "online" | "in-game" | "offline";
  onAddFriend?: () => void;
}

/** Player profile with level, rank, status and a stat row. */
const PlayerCard = React.forwardRef<HTMLDivElement, PlayerCardProps>(({ name, handle, avatarSrc, level, rank, stats = [], status = "offline", onAddFriend, className, ...props }, ref) => (
  <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
    <div className="flex items-center gap-3">
      <span className="relative"><Initials name={name} src={avatarSrc} size={52} /><span aria-hidden className={cn("absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-card", status === "offline" ? "bg-muted-foreground" : "bg-primary")} /></span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-semibold text-foreground">{name}</p>
        <p className="truncate text-xs text-muted-foreground">{handle ? handle + " · " : ""}{status === "in-game" ? "In game" : status === "online" ? "Online" : "Offline"}</p>
      </div>
      <div className="text-right"><p className="text-[11px] uppercase tracking-wide text-muted-foreground">Level</p><p className="text-2xl font-semibold tabular-nums text-foreground">{level}</p></div>
    </div>
    {rank && <p className="mt-3 inline-block rounded-md border border-border px-2 py-0.5 text-xs font-medium text-foreground">{rank}</p>}
    {stats.length > 0 && <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-border pt-3">{stats.map((s) => <div key={s.label}><dd className="text-sm font-semibold tabular-nums text-foreground">{s.value}</dd><dt className="text-[11px] text-muted-foreground">{s.label}</dt></div>)}</dl>}
    {onAddFriend && <button type="button" onClick={onAddFriend} className="mt-3 h-10 w-full rounded-md bg-primary text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Add friend</button>}
  </div>
));
PlayerCard.displayName = "PlayerCard";

export { PlayerCard };
