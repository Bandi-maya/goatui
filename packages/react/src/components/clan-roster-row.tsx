"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Initials } from "../lib/game-utils";

export interface ClanRosterRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  name: string;
  role?: "leader" | "officer" | "member";
  status?: "online" | "in-game" | "offline";
  /** For example "2 h ago". Shown when offline. */
  lastSeen?: string;
  contribution?: string;
}

const STATUS = { online: "Online", "in-game": "In game", offline: "Offline" } as const;

/** A clan member with role and presence in words. */
const ClanRosterRow = React.forwardRef<HTMLDivElement, ClanRosterRowProps>(({ name, role = "member", status = "offline", lastSeen, contribution, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-[460px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
    <Initials name={name} />
    <div className="min-w-0 flex-1"><strong className="block truncate text-sm">{name}<span className="ml-2 text-xs font-normal capitalize text-muted-foreground">{role}</span></strong><span className="text-xs text-muted-foreground">{contribution}</span></div>
    <span className="flex items-center gap-1.5 text-xs"><span aria-hidden="true" className={cn("size-2 rounded-full", status === "offline" ? "bg-muted-foreground" : status === "in-game" ? "bg-warning" : "bg-success")} /><span>{STATUS[status]}{status === "offline" && lastSeen ? ` · ${lastSeen}` : ""}</span></span>
  </div>
));
ClanRosterRow.displayName = "ClanRosterRow";

export { ClanRosterRow };
