"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export type BlisterDoseStatus = "taken" | "upcoming" | "missed";

export interface BlisterDose {
  id: string;
  dayLabel: string;
  timeLabel: string;
  status: BlisterDoseStatus;
}

const DEFAULT_DOSES: BlisterDose[] = [
  { id: "mon", dayLabel: "Mon", timeLabel: "8 AM", status: "taken" },
  { id: "tue", dayLabel: "Tue", timeLabel: "8 AM", status: "taken" },
  { id: "wed", dayLabel: "Wed", timeLabel: "8 AM", status: "taken" },
  { id: "thu", dayLabel: "Thu", timeLabel: "8 AM", status: "missed" },
  { id: "fri", dayLabel: "Fri", timeLabel: "8 AM", status: "taken" },
  { id: "sat", dayLabel: "Sat", timeLabel: "8 AM", status: "upcoming" },
  { id: "sun", dayLabel: "Sun", timeLabel: "8 AM", status: "upcoming" },
];

/** Push-through blister strip: one bubble per dose, pressed when taken. */
export interface MedBlisterStripRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onTake"> {
  label?: string;
  doses?: BlisterDose[];
  onTake?: (dose: BlisterDose) => void;
}

export const MedBlisterStripRow = React.forwardRef<HTMLDivElement, MedBlisterStripRowProps>(
  function MedBlisterStripRow(
    { className, label = "Amma's morning pills", doses = DEFAULT_DOSES, onTake, ...props },
    ref
  ) {
    const [takenIds, setTakenIds] = React.useState<string[]>([]);

    const resolved = doses.map((d) =>
      takenIds.includes(d.id) ? { ...d, status: "taken" as BlisterDoseStatus } : d
    );
    const takenCount = resolved.filter((d) => d.status === "taken").length;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-medium text-foreground">{label}</p>
          <span className="shrink-0 rounded-full bg-border px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {takenCount}/{resolved.length} taken
          </span>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {resolved.map((dose) => {
            const taken = dose.status === "taken";
            const missed = dose.status === "missed";
            return (
              <div key={dose.id} className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  disabled={taken || missed}
                  aria-pressed={taken}
                  aria-label={
                    taken
                      ? `${dose.dayLabel} dose taken`
                      : missed
                        ? `${dose.dayLabel} dose missed`
                        : `Mark ${dose.dayLabel} dose taken`
                  }
                  onClick={() => {
                    setTakenIds((ids) => [...ids, dose.id]);
                    onTake?.(dose);
                  }}
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold transition-all",
                    taken
                      ? "border-transparent bg-border text-muted-foreground shadow-inner"
                      : missed
                        ? "border-destructive/50 bg-destructive/10 text-destructive"
                        : "border-primary/60 bg-primary/10 text-primary hover:bg-primary/20"
                  )}
                >
                  {taken ? <CheckIcon className="h-3.5 w-3.5" /> : dose.dayLabel.slice(0, 1)}
                </button>
                <span
                  className={cn(
                    "text-[10px]",
                    missed ? "font-medium text-destructive" : "text-muted-foreground"
                  )}
                >
                  {missed ? "missed" : dose.dayLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);

export default MedBlisterStripRow;
