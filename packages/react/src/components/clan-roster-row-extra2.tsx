"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface ClanRosterRowPropsExtra2 extends React.HTMLAttributes<HTMLDivElement> {
  member?: string;
  role?: "leader" | "officer" | "member";
  level?: number;
  weeklyXp?: number;
  online?: boolean;
}

const ROLE_TONE = {
  leader: "bg-warning/10 text-warning",
  officer: "bg-primary/10 text-primary",
  member: "bg-muted text-muted-foreground",
} as const;

/** Clan roster row: member, role chip, level and weekly contribution. */
export const ClanRosterRowExtra2 = React.forwardRef<HTMLDivElement, ClanRosterRowPropsExtra2>(function ClanRosterRowExtra2(
  { className, member = "n0tail", role = "officer", level = 84, weeklyXp = 12500, online = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <div className="relative shrink-0">
        <InitialsAvatar name={member} size={32} />
        <span aria-hidden className={cn("absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-card", online ? "bg-success" : "bg-muted-foreground/40")} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{member}</p>
        <p className="break-words text-xs tabular-nums text-muted-foreground">Level {level} &middot; {weeklyXp.toLocaleString()} XP this week</p>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium capitalize", ROLE_TONE[role])}>{role}</span>
    </div>
  );
});
