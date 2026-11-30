"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface LineupEntry {
  id: string;
  name: string;
  /** e.g. "Headliner" or "Keynote". */
  role?: string;
  /** Preformatted, e.g. "21:00 - 22:30". */
  time?: string;
  stage?: string;
  avatarUrl?: string;
}

export interface EventLineupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  entries?: LineupEntry[];
  onSelect?: (id: string) => void;
  emptyMessage?: React.ReactNode;
}

/** Event lineup: performers or speakers with their slot and stage. */
export const EventLineup = React.forwardRef<HTMLDivElement, EventLineupProps>(function EventLineup(
  { className, title = "Lineup", entries = [], onSelect, emptyMessage = "Lineup to be announced", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      {entries.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{emptyMessage}</p>
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card text-card-foreground">
          {entries.map((e) => {
            const inner = (
              <>
                {e.avatarUrl ? (
                  <img alt="" src={e.avatarUrl} className="size-10 shrink-0 rounded-full bg-muted object-cover" />
                ) : (
                  <InitialsAvatar name={e.name} size={40} />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-foreground">{e.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">{e.role}{e.role && e.stage && " · "}{e.stage}</span>
                </span>
                {e.time && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{e.time}</span>}
              </>
            );
            return (
              <li key={e.id}>
                {onSelect ? (
                  <button type="button" onClick={() => onSelect(e.id)} className="flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-muted/60">{inner}</button>
                ) : (
                  <div className="flex items-center gap-3 p-4">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
});
