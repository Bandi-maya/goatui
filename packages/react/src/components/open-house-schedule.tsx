"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, useControllable } from "../lib/jobs-utils";

export interface OpenHouseSlot {
  id: string;
  day: string;
  start: string;
  end: string;
  spots?: number;
}

export interface OpenHouseScheduleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  address?: string;
  slots: readonly OpenHouseSlot[];
  /** Ids of slots the user plans to attend. */
  going?: readonly string[];
  defaultGoing?: readonly string[];
  onGoingChange?: (ids: string[]) => void;
}

/** Open house times. Each slot is a toggle. Full slots cannot be joined. */
const OpenHouseSchedule = React.forwardRef<HTMLDivElement, OpenHouseScheduleProps>(({ address, slots, going, defaultGoing = [], onGoingChange, className, ...props }, ref) => {
  const [ids, setIds] = useControllable<readonly string[]>(going, defaultGoing, onGoingChange as ((v: readonly string[]) => void) | undefined);
  const toggle = (id: string) => setIds(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[380px]", className)} {...props}>
      <strong className="block text-sm">Open house</strong>
      {address ? <span className="text-xs text-muted-foreground">{address}</span> : null}
      <ul className="mt-2 space-y-2">
        {slots.map((s) => {
          const on = ids.includes(s.id);
          const full = s.spots === 0;
          return (
            <li key={s.id} className="flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-1">
              <span className="text-sm">
                <span className="font-medium">{s.day}</span>
                <span className="block text-xs text-muted-foreground tabular-nums">{s.start} to {s.end}{s.spots !== undefined ? ` · ${full ? "full" : `${s.spots} spots`}` : ""}</span>
              </span>
              <button type="button" aria-pressed={on} disabled={full && !on} aria-label={`${on ? "Cancel" : "Reserve"} ${s.day} ${s.start}`} onClick={() => toggle(s.id)} className={cn("min-h-11 rounded-full px-4 text-sm font-semibold transition-transform active:scale-[0.96] disabled:opacity-40", focusRing, on ? "bg-primary text-primary-foreground" : "border border-border")}>
                {on ? "Going" : "RSVP"}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
OpenHouseSchedule.displayName = "OpenHouseSchedule";

export { OpenHouseSchedule };
