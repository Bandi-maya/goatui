"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PresenceState = "online" | "away" | "offline";

export interface PresencePerson {
  id: string;
  name: string;
  activity: string;
  state: PresenceState;
}

export interface PresenceRosterListProps extends React.HTMLAttributes<HTMLDivElement> {
  people?: PresencePerson[];
  title?: string;
}

const DEFAULT_PEOPLE: PresencePerson[] = [
  { id: "p-1", name: "Asha Rao", activity: "Editing Pricing page", state: "online" },
  { id: "p-2", name: "Dev Patel", activity: "Viewing Roadmap", state: "online" },
  { id: "p-3", name: "Lena Kim", activity: "In a call", state: "away" },
  { id: "p-4", name: "Bandi Maya", activity: "Last seen 1h ago", state: "offline" },
];

const STATE_DOT: Record<PresenceState, string> = {
  online: "bg-success",
  away: "bg-warning",
  offline: "bg-border",
};

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

const PresenceRosterList = React.forwardRef<HTMLDivElement, PresenceRosterListProps>(
  ({ className, people = DEFAULT_PEOPLE, title = "Who's here", ...props }, ref) => {
    const online = people.filter((p) => p.state === "online").length;
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">{title}</h3>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-medium text-success">
            {online} online
          </span>
        </div>
        <ul className="mt-3 space-y-2">
          {people.map((p) => (
            <li key={p.id} className="flex items-center gap-3">
              <span className="relative shrink-0">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary"
                  aria-hidden
                >
                  {initials(p.name)}
                </span>
                <span
                  className={cn(
                    "absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card",
                    STATE_DOT[p.state]
                  )}
                  aria-hidden
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-foreground">{p.name}</span>
                <span className="block truncate text-[11px] text-muted-foreground">{p.activity}</span>
              </span>
              <span className="shrink-0 text-[11px] capitalize text-muted-foreground">{p.state}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
PresenceRosterList.displayName = "PresenceRosterList";

export { PresenceRosterList };
