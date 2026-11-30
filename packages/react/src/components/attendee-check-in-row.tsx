"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AttendeeCheckInRowProps {
  name: string;
  ticket: string;
  email?: string;
  checkedIn?: boolean;
  defaultCheckedIn?: boolean;
  /** Time shown after check-in, for example "09:42". */
  time?: string;
  onCheckedInChange?: (checkedIn: boolean) => void;
  className?: string;
}

/** Door list row. The switch checks the person in or undoes it; the state is also written ("Checked in 09:42"). */
function AttendeeCheckInRow({ name, ticket, email, checkedIn, defaultCheckedIn = false, time, onCheckedInChange, className }: AttendeeCheckInRowProps) {
  const [inner, setInner] = React.useState(defaultCheckedIn);
  const on = checkedIn ?? inner;
  const toggle = () => { const n = !on; if (checkedIn === undefined) setInner(n); onCheckedInChange?.(n); };
  return (
    <div className={cn("flex items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)}>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-foreground">{name}</p><p className="truncate text-xs text-muted-foreground">{ticket}{email ? `, ${email}` : ""}</p></div>
      <p className={cn("text-xs font-medium", on ? "text-success" : "text-muted-foreground")}>{on ? `Checked in${time ? " " + time : ""}` : "Not arrived"}</p>
      <button type="button" role="switch" aria-checked={on} aria-label={`Check in ${name}`} onClick={toggle} className={cn("relative h-11 w-14 shrink-0 rounded-full border border-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", on ? "bg-success" : "bg-muted")}>
        <span aria-hidden className={cn("absolute top-1/2 h-7 w-7 -translate-y-1/2 rounded-full bg-background shadow transition-transform duration-200 ease-out motion-reduce:transition-none", on ? "translate-x-[1.5rem]" : "translate-x-1")} />
      </button>
    </div>
  );
}

export { AttendeeCheckInRow };
