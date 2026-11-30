"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar, TickIcon } from "../lib/select-shared";

export interface Attendee {
  id: string;
  name: string;
  ticketType?: string;
  reference?: string;
  checkedIn?: boolean;
  avatarUrl?: string;
}

export interface AttendeeListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onToggle"> {
  title?: string;
  attendees?: Attendee[];
  /** Filter text, controlled by the component when not given. */
  searchable?: boolean;
  onToggleCheckIn?: (id: string, checkedIn: boolean) => void;
  emptyMessage?: React.ReactNode;
}

/** Door attendee list: searchable names with check-in toggles and a checked-in count. */
export const AttendeeList = React.forwardRef<HTMLDivElement, AttendeeListProps>(function AttendeeList(
  { className, title = "Attendees", attendees = [], searchable = true, onToggleCheckIn, emptyMessage = "No attendees", ...props }, ref
) {
  const [q, setQ] = React.useState("");
  const query = q.trim().toLowerCase();
  const shown = query ? attendees.filter((a) => a.name.toLowerCase().includes(query) || a.reference?.toLowerCase().includes(query)) : attendees;
  const checkedCount = attendees.filter((a) => a.checkedIn).length;

  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="text-xs tabular-nums text-muted-foreground">{checkedCount}/{attendees.length} checked in</p>
      </div>
      {searchable && (
        <input
          type="search"
          aria-label="Search attendees"
          placeholder="Search name or reference"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className={cn("mb-3 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground", FOCUS_RING)}
        />
      )}
      {shown.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-foreground">{emptyMessage}</p>
      ) : (
        <ul className="divide-y divide-border rounded-xl border border-border bg-card text-card-foreground">
          {shown.map((a) => (
            <li key={a.id} className="flex items-center gap-3 p-3">
              {a.avatarUrl ? (
                <img alt="" src={a.avatarUrl} className="size-9 shrink-0 rounded-full bg-muted object-cover" />
              ) : (
                <InitialsAvatar name={a.name} size={36} />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{a.name}</p>
                <p className="truncate text-xs text-muted-foreground">{a.ticketType}{a.ticketType && a.reference && " · "}<span className="tabular-nums">{a.reference}</span></p>
              </div>
              {onToggleCheckIn && (
                <button
                  type="button"
                  aria-pressed={!!a.checkedIn}
                  aria-label={`${a.checkedIn ? "Undo check-in" : "Check in"} ${a.name}`}
                  onClick={() => onToggleCheckIn(a.id, !a.checkedIn)}
                  className={cn(
                    "inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors",
                    FOCUS_RING,
                    a.checkedIn ? "border-success/40 bg-success/10 text-success" : "border-border text-foreground hover:bg-muted"
                  )}
                >
                  {a.checkedIn && <TickIcon size={12} />}
                  {a.checkedIn ? "Checked in" : "Check in"}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
