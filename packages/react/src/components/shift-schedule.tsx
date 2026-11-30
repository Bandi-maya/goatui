"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { WEEKDAYS_SHORT, MONTHS_SHORT, iso } from "../lib/date-shared";

export interface Shift {
  id: string;
  label: string;
  /** e.g. "09:00-17:00" */
  time?: string;
  tone?: "primary" | "success" | "warning";
}

export interface ShiftRow {
  id: string;
  person: string;
  role?: string;
  /** dayIso (yyyy-mm-dd) -> shift; missing = off. */
  shifts: Record<string, Shift>;
}

export interface ShiftScheduleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  days?: Date[];
  rows?: ShiftRow[];
  onSelectShift?: (rowId: string, shiftId: string) => void;
  offLabel?: string;
}

const TONE: Record<string, string> = {
  primary: "bg-primary/10 text-primary border-primary/30",
  success: "bg-success/10 text-success border-success/30",
  warning: "bg-warning/10 text-warning border-warning/30",
};

/** Shift schedule grid: people rows x day columns with shift chips. */
export const ShiftSchedule = React.forwardRef<HTMLDivElement, ShiftScheduleProps>(function ShiftSchedule(
  { className, days = [], rows = [], onSelectShift, offLabel = "Off", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full overflow-x-auto", className)} {...props}>
      <table className="w-full min-w-3xl border-collapse text-sm">
        <caption className="sr-only">Shift schedule</caption>
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="px-3 py-2 text-left text-xs font-semibold text-muted-foreground">Team</th>
            {days.map((d) => (
              <th key={iso(d)} scope="col" className="px-2 py-2 text-center text-xs font-semibold text-muted-foreground">
                {WEEKDAYS_SHORT[d.getDay()]} <span className="tabular-nums">{d.getDate()} {MONTHS_SHORT[d.getMonth()]}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-border last:border-0">
              <th scope="row" className="px-3 py-2 text-left">
                <span className="block truncate text-sm font-medium text-foreground">{row.person}</span>
                {row.role && <span className="block truncate text-xs text-muted-foreground">{row.role}</span>}
              </th>
              {days.map((d) => {
                const shift = row.shifts[iso(d)];
                return (
                  <td key={iso(d)} className="px-2 py-2 text-center">
                    {shift ? (
                      <button
                        type="button"
                        onClick={() => onSelectShift?.(row.id, shift.id)}
                        className={cn("w-full rounded-lg border px-2 py-1.5 transition-colors", FOCUS_RING, TONE[shift.tone ?? "primary"])}
                      >
                        <span className="block truncate text-xs font-semibold">{shift.label}</span>
                        {shift.time && <span className="block text-[10px] tabular-nums opacity-80">{shift.time}</span>}
                      </button>
                    ) : (
                      <span className="text-xs text-muted-foreground/60">{offLabel}</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
