"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, useControllable } from "../lib/health-utils";

export interface Medication {
  id: string;
  name: string;
  dose: string;
  time: string;
}

export interface MedicationReminderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  medications: readonly Medication[];
  /** Ids of doses taken today. */
  taken?: readonly string[];
  defaultTaken?: readonly string[];
  onTakenChange?: (ids: string[]) => void;
  title?: string;
}

/** Today's doses in time order. The first one not taken is marked next. */
const MedicationReminder = React.forwardRef<HTMLDivElement, MedicationReminderProps>(({ medications, taken, defaultTaken = [], onTakenChange, title = "Today's doses", className, ...props }, ref) => {
  const [ids, setIds] = useControllable<readonly string[]>(taken, defaultTaken, onTakenChange as ((v: readonly string[]) => void) | undefined);
  const toggle = (id: string) => setIds(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  const next = medications.find((m) => !ids.includes(m.id))?.id;
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[360px]", className)} {...props}>
      <div className="flex items-baseline justify-between">
        <strong className="text-sm">{title}</strong>
        <span role="status" className="text-xs tabular-nums text-muted-foreground">{ids.length} of {medications.length} taken</span>
      </div>
      <ul className="mt-2 divide-y divide-border">
        {medications.map((m) => {
          const on = ids.includes(m.id);
          return (
            <li key={m.id} className="flex items-center gap-3 py-1">
              <span className="w-14 shrink-0 text-xs tabular-nums text-muted-foreground">{m.time}</span>
              <span className="min-w-0 flex-1">
                <span className={cn("block text-sm font-medium", on && "text-muted-foreground line-through")}>{m.name}</span>
                <span className="text-xs text-muted-foreground">{m.dose}{m.id === next ? " · next" : ""}</span>
              </span>
              <button type="button" role="switch" aria-checked={on} aria-label={`${m.name} taken`} onClick={() => toggle(m.id)} className={cn("grid min-h-11 min-w-11 place-items-center", focusRing)}>
                <span className={cn("flex h-6 w-10 items-center rounded-full p-0.5 transition-colors", on ? "bg-primary" : "bg-secondary")}>
                  <i className={cn("size-5 rounded-full bg-card shadow transition-transform motion-reduce:transition-none", on && "translate-x-4")} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
MedicationReminder.displayName = "MedicationReminder";

export { MedicationReminder };
