"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type AgentStatus = "online" | "busy" | "offline";

export interface SupportAgent {
  id: string;
  name: string;
  status: AgentStatus;
  activeChats: number;
  capacity: number;
}

export interface AgentStatusListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  agents?: SupportAgent[];
  title?: string;
  onSelect?: (id: SupportAgent["id"]) => void;
}

const DEFAULT_AGENTS: SupportAgent[] = [
  { id: "ag1", name: "Maya", status: "online", activeChats: 3, capacity: 5 },
  { id: "ag2", name: "Tom", status: "busy", activeChats: 5, capacity: 5 },
  { id: "ag3", name: "Priya", status: "offline", activeChats: 0, capacity: 5 },
];

const DOT: Record<AgentStatus, string> = {
  online: "bg-success",
  busy: "bg-warning",
  offline: "bg-muted-foreground",
};

const AgentStatusList = React.forwardRef<HTMLDivElement, AgentStatusListProps>(
  ({ className, agents = DEFAULT_AGENTS, title = "Agents", onSelect, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <h3 className="mb-2 font-serif text-lg text-foreground">{title}</h3>
      <ul className="divide-y divide-dashed divide-border">
        {agents.map((a) => (
          <li key={a.id}>
            <button
              type="button"
              onClick={() => onSelect?.(a.id)}
              className="flex min-h-11 w-full items-center gap-2 py-2 text-left transition-colors duration-150 hover:bg-muted/50"
            >
              <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-medium text-foreground">
                {a.name.slice(0, 1)}
                <span
                  className={cn("absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-card", DOT[a.status])}
                  aria-hidden
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-foreground">{a.name}</span>
                <span className="block text-[11px] capitalize text-muted-foreground">{a.status}</span>
              </span>
              <span className="flex shrink-0 items-center gap-1.5">
                <span className="h-1 w-14 overflow-hidden rounded bg-border">
                  <span
                    className={cn("block h-full rounded", a.activeChats >= a.capacity ? "bg-destructive" : "bg-primary")}
                    style={{ width: `${Math.min(100, (a.activeChats / Math.max(1, a.capacity)) * 100)}%` }}
                  />
                </span>
                <span className="text-[11px] tabular-nums text-muted-foreground">
                  {a.activeChats}/{a.capacity}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
);
AgentStatusList.displayName = "AgentStatusList";

export { AgentStatusList };
