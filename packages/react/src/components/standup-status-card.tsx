"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, ClockIcon } from "../lib/icons";

export interface StandupEntry {
  id: string;
  name: string;
  submitted: boolean;
  summary?: string;
  time?: string;
}

export interface StandupStatusCardProps extends React.HTMLAttributes<HTMLDivElement> {
  entries?: StandupEntry[];
  day?: string;
  onNudge?: (id: StandupEntry["id"]) => void;
}

const DEFAULT_ENTRIES: StandupEntry[] = [
  { id: "st-1", name: "Asha Rao", submitted: true, summary: "Pricing page review, then launch email.", time: "9:42 AM" },
  { id: "st-2", name: "Dev Patel", submitted: true, summary: "Webhook retries fix, pairing with Lena.", time: "10:05 AM" },
  { id: "st-3", name: "Lena Kim", submitted: false },
  { id: "st-4", name: "Bandi Maya", submitted: false },
];

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

const StandupStatusCard = React.forwardRef<HTMLDivElement, StandupStatusCardProps>(
  ({ className, entries = DEFAULT_ENTRIES, day = "Today", onNudge, ...props }, ref) => {
    const done = entries.filter((e) => e.submitted).length;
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
          <h3 className="font-serif text-lg text-foreground">Standup - {day}</h3>
          <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">
            {done}/{entries.length} in
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={entries.length}
          aria-valuenow={done}
          aria-label="Standup submissions"
          className="mt-2 h-1.5 w-full overflow-hidden rounded bg-border"
        >
          <span className="block h-full rounded bg-primary" style={{ width: `${(done / Math.max(1, entries.length)) * 100}%` }} />
        </div>
        <ul className="mt-3 space-y-2">
          {entries.map((e) => (
            <li key={e.id} className="flex items-center gap-2.5">
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                  e.submitted ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                )}
                aria-hidden
              >
                {e.submitted ? <CheckIcon className="h-3 w-3" /> : <ClockIcon className="h-3 w-3" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-foreground">{e.name}</span>
                {e.submitted && e.summary ? (
                  <span className="block truncate text-[11px] text-muted-foreground">{e.summary}</span>
                ) : null}
              </span>
              {e.submitted ? (
                <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{e.time}</span>
              ) : (
                <button
                  type="button"
                  onClick={() => onNudge?.(e.id)}
                  className="shrink-0 rounded-md border border-border px-2 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                >
                  Nudge
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
StandupStatusCard.displayName = "StandupStatusCard";

export { StandupStatusCard };
