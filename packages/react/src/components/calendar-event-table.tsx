"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon } from "../lib/table-shared";
import { FOCUS_RING } from "./check-box";

export interface CalendarEvent {
  /** Day of month. */
  day: number;
  label: string;
  tone?: "accent" | "success" | "warning";
}

export interface CalendarEventTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  events?: CalendarEvent[];
  /** First month shown, as a Date (its month and year are used). Defaults to November 2026, the demo month. */
  initialMonth?: Date;
  /** Day highlighted as today in the initial month; default 24. */
  today?: number;
  onMonthChange?: (month: Date) => void;
}

const DEMO_EVENTS: CalendarEvent[] = [
  { day: 3, label: "Design sync" },
  { day: 6, label: "Ship v0.9", tone: "success" },
  { day: 11, label: "1:1 Meera" },
  { day: 11, label: "Hiring loop", tone: "warning" },
  { day: 17, label: "Sprint review" },
  { day: 24, label: "Tables drop", tone: "success" },
  { day: 24, label: "Retro", tone: "warning" },
  { day: 27, label: "OSS triage" },
];

const EV_TONE: Record<string, string> = {
  accent: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
};

/** Month grid rendered as a table with event chips per day. Events show only in the initial month. */
const CalendarEventTable = React.forwardRef<HTMLDivElement, CalendarEventTableProps>(
  ({ events = DEMO_EVENTS, initialMonth, today = 24, onMonthChange, className, ...props }, ref) => {
    const base = initialMonth ?? new Date(2026, 10, 1);
    const [off, setOff] = React.useState(0);
    const first = new Date(base.getFullYear(), base.getMonth() + off, 1);
    const dim = new Date(base.getFullYear(), base.getMonth() + off + 1, 0).getDate();
    const lead = (first.getDay() + 6) % 7; // Monday first
    const isBase = off === 0;
    const weeks: (number | null)[][] = [];
    let day = 1 - lead;
    while (day <= dim) {
      const wk: (number | null)[] = [];
      for (let i = 0; i < 7; i++, day++) wk.push(day >= 1 && day <= dim ? day : null);
      weeks.push(wk);
    }
    const title = first.toLocaleString("en-US", { month: "long", year: "numeric" });
    const goto = (d: number) => {
      const next = off + d;
      setOff(next);
      onMonthChange?.(new Date(base.getFullYear(), base.getMonth() + next, 1));
    };
    return (
      <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card p-3", className)} {...props}>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="text-[14px] font-bold text-foreground">{title}</h3>
          <span className="flex gap-1.5">
            <button type="button" aria-label="Previous month" onClick={() => goto(-1)} className={cn("grid size-8 place-items-center rounded-md border border-border text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
              <ChevronLeftIcon size={14} />
            </button>
            <button type="button" aria-label="Next month" onClick={() => goto(1)} className={cn("grid size-8 place-items-center rounded-md border border-border text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
              <ChevronRightIcon size={14} />
            </button>
          </span>
        </div>
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <th key={d} className="pb-1 text-left text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((wk, wi) => (
              <tr key={wi}>
                {wk.map((d, di) => (
                  <td key={di} className={cn("h-16 w-[14.28%] border border-border/60 p-1 align-top", d === null && "bg-muted/30")}>
                    {d !== null && (
                      <>
                        <span
                          className={cn(
                            "inline-grid size-5 place-items-center rounded-full text-[11px] tabular-nums",
                            isBase && d === today ? "bg-primary font-bold text-primary-foreground" : "text-foreground"
                          )}
                        >
                          {d}
                        </span>
                        <span className="mt-0.5 grid gap-0.5">
                          {(isBase ? events.filter((e) => e.day === d) : []).map((e) => (
                            <span key={e.label} className={cn("block truncate rounded px-1 py-px text-[9px] font-semibold", EV_TONE[e.tone ?? "accent"])}>
                              {e.label}
                            </span>
                          ))}
                        </span>
                      </>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
);
CalendarEventTable.displayName = "CalendarEventTable";

export { CalendarEventTable };
