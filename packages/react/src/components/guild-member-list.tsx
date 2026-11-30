"use client";

import * as React from "react";
import { cn } from "../lib/utils";
 import { Initials } from "../lib/initials";

export type GuildRole = "leader" | "officer" | "member";
export interface GuildMember { id: string; name: string; role: GuildRole; online: boolean; contribution: number; lastSeen?: string }
export interface GuildMemberListProps extends React.HTMLAttributes<HTMLDivElement> {
  members: readonly GuildMember[];
  onMemberSelect?: (id: string) => void;
}

const ORDER: Record<GuildRole, number> = { leader: 0, officer: 1, member: 2 };
const LABEL: Record<GuildRole, string> = { leader: "Leader", officer: "Officer", member: "Member" };

/** Guild roster grouped by role, online first. A filter switches between everyone and online. Contribution shows as a small bar. */
const GuildMemberList = React.forwardRef<HTMLDivElement, GuildMemberListProps>(({ members, onMemberSelect, className, ...props }, ref) => {
  const [onlyOnline, setOnlyOnline] = React.useState(false);
  const max = Math.max(1, ...members.map((m) => m.contribution));
  const rows = [...members].filter((m) => !onlyOnline || m.online).sort((a, b) => ORDER[a.role] - ORDER[b.role] || Number(b.online) - Number(a.online) || b.contribution - a.contribution);
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <div className="flex items-center justify-between border-b border-border px-3 py-2"><p className="text-sm font-medium text-foreground">{members.length} members · {members.filter((m) => m.online).length} online</p>
        <button type="button" aria-pressed={onlyOnline} onClick={() => setOnlyOnline((v) => !v)} className={cn("h-8 rounded-md border px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", onlyOnline ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground")}>Online only</button></div>
      <ul>{rows.map((m) => (
        <li key={m.id} className="border-b border-border last:border-b-0"><button type="button" onClick={() => onMemberSelect?.(m.id)} className="flex min-h-14 w-full items-center gap-3 px-3 py-2 text-left hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Initials name={m.name} size={36} />
          <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-foreground">{m.name}</span><span className="block text-xs text-muted-foreground">{LABEL[m.role]} · {m.online ? "Online" : m.lastSeen ?? "Offline"}</span></span>
          <span className="w-20"><span className="block text-right text-xs tabular-nums text-muted-foreground">{m.contribution.toLocaleString()}</span><span aria-hidden className="mt-1 block h-1 overflow-hidden rounded-full bg-muted"><span className="block h-full bg-primary" style={{ width: `${(m.contribution / max) * 100}%` }} /></span></span>
        </button></li>))}</ul>
    </div>
  );
});
GuildMemberList.displayName = "GuildMemberList";

export { GuildMemberList };
