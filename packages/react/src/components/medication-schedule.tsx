"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { TickIcon } from "../lib/select-shared";

export interface Dose {
  id: string;
  medication: string;
  dosage?: string;
  /** Preformatted, e.g. "08:00". */
  time: string;
  instructions?: string;
  taken?: boolean;
}

export interface MedicationScheduleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onToggle"> {
  title?: string;
  /** Preformatted, e.g. "Today, 29 Nov". */
  dateLabel?: string;
  doses?: Dose[];
  onToggle?: (id: string, taken: boolean) => void;
}

/** Medication schedule: today's doses grouped in time order with taken toggles. */
export const MedicationSchedule = React.forwardRef<HTMLDivElement, MedicationScheduleProps>(function MedicationSchedule(
  { className, title = "Today's medication", dateLabel, doses = [], onToggle, ...props }, ref
) {
  const [internal, setInternal] = React.useState<Record<string, boolean>>({});
  const takenCount = doses.filter((d) => d.taken ?? internal[d.id] ?? false).length;

  const toggle = (d: Dose) => {
    const next = !(d.taken ?? internal[d.id] ?? false);
    setInternal((m) => ({ ...m, [d.id]: next }));
    onToggle?.(d.id, next);
  };

  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="text-xs tabular-nums text-muted-foreground">{dateLabel && `${dateLabel} · `}{takenCount}/{doses.length} taken</p>
      </div>
      <ul className="mt-3 space-y-2">
        {doses.map((d) => {
          const taken = d.taken ?? internal[d.id] ?? false;
          return (
            <li key={d.id}>
              <button
                type="button"
                aria-pressed={taken}
                onClick={() => toggle(d)}
                className={cn("flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors", FOCUS_RING, taken ? "border-success/40 bg-success/5" : "border-border hover:bg-muted/60")}
              >
                <span aria-hidden className={cn("grid size-5 shrink-0 place-items-center rounded-full border", taken ? "border-success bg-success text-success-foreground" : "border-input text-transparent")}>
                  <TickIcon />
                </span>
                <span className="shrink-0 text-xs font-semibold tabular-nums text-muted-foreground">{d.time}</span>
                <span className="min-w-0 flex-1">
                  <span className={cn("block truncate text-sm font-medium", taken ? "text-muted-foreground line-through" : "text-foreground")}>
                    {d.medication}{d.dosage && <span className="font-normal tabular-nums"> {d.dosage}</span>}
                  </span>
                  {d.instructions && <span className="block truncate text-xs text-muted-foreground">{d.instructions}</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
