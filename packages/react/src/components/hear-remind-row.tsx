"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HearRemindChannel {
  id: string;
  /** Channel name, for example Text message. */
  label: string;
  /** Lead time as written, for example 1 day before. */
  lead: string;
}

export interface HearRemindRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Appointment as written, for example Hearing aid check. */
  appointment: string;
  /** Date and time as written. */
  when: string;
  /** Reminder channels on offer. */
  channels: HearRemindChannel[];
  /** Controlled ids of the reminders that are on. */
  on?: string[];
  /** Initial ids of the reminders that are on when uncontrolled. */
  defaultOn?: string[];
  /** Called with the ids of the reminders that are on when one changes. */
  onOnChange?: (ids: string[]) => void;
}

/** An appointment reminder row. The appointment and time, and one switch per channel with its lead time (Text message, 1 day before). A line lists the reminders that are on, or says none are. Controlled or uncontrolled. Reminders are props, nothing is sent here. */
const HearRemindRow = React.forwardRef<HTMLDivElement, HearRemindRowProps>(({ appointment, when, channels, on, defaultOn = [], onOnChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultOn);
  const cur = on ?? inner;
  const flip = (id: string) => { const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; if (on === undefined) setInner(next); onOnChange?.(next); };
  const act = channels.filter((c) => cur.includes(c.id));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{appointment}</p>
      <p className="text-xs text-muted-foreground">{when}</p>
      <ul className="mt-2 flex flex-col gap-2">
        {channels.map((c) => { const k = cur.includes(c.id); return (
          <li key={c.id} className="flex items-center justify-between gap-2">
            <span className="min-w-0 text-sm text-foreground">{c.label}<span className="block text-xs text-muted-foreground">{c.lead}</span></span>
            <button type="button" role="switch" aria-checked={k} aria-label={c.label} onClick={() => flip(c.id)} className={cn("inline-flex min-h-10 shrink-0 items-center gap-1 rounded-md border-2 px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", k ? "border-primary" : "border-border")}>{k && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{k ? "On" : "Off"}</button>
          </li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{act.length === 0 ? "No reminders on" : `${act.length} ${act.length === 1 ? "reminder" : "reminders"} on: ${act.map((c) => `${c.label}, ${c.lead}`).join("; ")}`}</p>
    </div>
  );
});
HearRemindRow.displayName = "HearRemindRow";

export { HearRemindRow };
