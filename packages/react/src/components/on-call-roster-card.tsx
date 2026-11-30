"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OnCallShift {
  id: string;
  name: string;
  window: string;
  isCurrent?: boolean;
  isNext?: boolean;
}

export interface OnCallRosterCardProps extends React.HTMLAttributes<HTMLDivElement> {
  shifts?: OnCallShift[];
  handover?: string;
  title?: string;
}

const DEFAULT_SHIFTS: OnCallShift[] = [
  { id: "oc-1", name: "Dev Patel", window: "Mon 9 AM - Wed 9 AM", isCurrent: true },
  { id: "oc-2", name: "Lena Kim", window: "Wed 9 AM - Fri 9 AM", isNext: true },
  { id: "oc-3", name: "Asha Rao", window: "Fri 9 AM - Mon 9 AM" },
];

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

const OnCallRosterCard = React.forwardRef<HTMLDivElement, OnCallRosterCardProps>(
  ({ className, shifts = DEFAULT_SHIFTS, handover = "Wed 9:00 AM IST", title = "On-call this week", ...props }, ref) => (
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
        <span className="text-[11px] text-muted-foreground">
          Handover <span className="font-medium tabular-nums text-foreground">{handover}</span>
        </span>
      </div>
      <ul className="mt-3 space-y-2">
        {shifts.map((s) => (
          <li
            key={s.id}
            className={cn(
              "flex items-center gap-3 rounded-md border p-2.5",
              s.isCurrent ? "border-primary/40 bg-primary/5" : "border-border"
            )}
          >
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold",
                s.isCurrent ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
              )}
              aria-hidden
            >
              {initials(s.name)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm text-foreground">{s.name}</span>
              <span className="block truncate text-[11px] tabular-nums text-muted-foreground">{s.window}</span>
            </span>
            {s.isCurrent ? (
              <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                On call now
              </span>
            ) : s.isNext ? (
              <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                Up next
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  )
);
OnCallRosterCard.displayName = "OnCallRosterCard";

export { OnCallRosterCard };
