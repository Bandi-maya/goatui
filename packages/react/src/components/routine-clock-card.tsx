"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RoutineTone = "primary" | "success" | "warning";

export interface RoutineActivity {
  label: string;
  timeLabel: string;
  /** Start hour, 0-24. */
  startHour: number;
  /** Length in hours. */
  durationHours: number;
  tone: RoutineTone;
}

const DEFAULT_ACTIVITIES: RoutineActivity[] = [
  { label: "Morning pills", timeLabel: "8:00 AM", startHour: 8, durationHours: 0.5, tone: "primary" },
  { label: "Walk with aide", timeLabel: "10:00 AM", startHour: 10, durationHours: 1, tone: "success" },
  { label: "Lunch", timeLabel: "1:00 PM", startHour: 13, durationHours: 1, tone: "warning" },
  { label: "Afternoon nap", timeLabel: "3:00 PM", startHour: 15, durationHours: 2, tone: "primary" },
  { label: "Evening pills", timeLabel: "8:00 PM", startHour: 20, durationHours: 0.5, tone: "primary" },
];

const R = 44;
const C = 2 * Math.PI * R;

/** A 24-hour care routine drawn as a clock dial; legend taps spotlight the activity arc. */
export interface RoutineClockCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  activities?: RoutineActivity[];
}

export const RoutineClockCard = React.forwardRef<HTMLDivElement, RoutineClockCardProps>(
  function RoutineClockCard(
    { className, title = "Nana's day, on the clock", activities = DEFAULT_ACTIVITIES, ...props },
    ref
  ) {
    const [active, setActive] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">{title}</p>
        <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row">
          <svg
            viewBox="0 0 120 120"
            className="h-36 w-36 shrink-0"
            role="img"
            aria-label="24 hour routine clock"
          >
            <circle cx="60" cy="60" r={R} fill="none" className="stroke-border" strokeWidth="6" />
            {[0, 6, 12, 18].map((h) => {
              const a = (h / 24) * 2 * Math.PI - Math.PI / 2;
              const x1 = 60 + (R - 6) * Math.cos(a);
              const y1 = 60 + (R - 6) * Math.sin(a);
              const x2 = 60 + R * Math.cos(a);
              const y2 = 60 + R * Math.sin(a);
              return (
                <line
                  key={h}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  className="stroke-muted-foreground"
                  strokeWidth="1.5"
                />
              );
            })}
            {activities.map((a) => {
              const dim = active !== null && active !== a.label;
              return (
                <circle
                  key={a.label}
                  cx="60"
                  cy="60"
                  r={R}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={active === a.label ? 9 : 6}
                  strokeDasharray={`${(a.durationHours / 24) * C} ${C}`}
                  strokeDashoffset={-(a.startHour / 24) * C}
                  transform="rotate(-90 60 60)"
                  strokeLinecap="round"
                  className={cn(
                    "transition-all",
                    a.tone === "success"
                      ? "text-success"
                      : a.tone === "warning"
                        ? "text-warning"
                        : "text-primary",
                    dim ? "opacity-20" : "opacity-100"
                  )}
                />
              );
            })}
            <text
              x="60"
              y="57"
              textAnchor="middle"
              className="fill-foreground text-[11px] font-semibold"
            >
              24h
            </text>
            <text x="60" y="70" textAnchor="middle" className="fill-muted-foreground text-[8px]">
              routine
            </text>
          </svg>
          <ul className="w-full min-w-0 flex-1 space-y-1">
            {activities.map((a) => (
              <li key={a.label}>
                <button
                  type="button"
                  aria-pressed={active === a.label}
                  onClick={() => setActive((cur) => (cur === a.label ? null : a.label))}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md px-2 py-1 text-left text-xs transition-colors",
                    active === a.label ? "bg-border" : "hover:bg-border/60"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full",
                      a.tone === "success"
                        ? "bg-success"
                        : a.tone === "warning"
                          ? "bg-warning"
                          : "bg-primary"
                    )}
                  />
                  <span className="min-w-0 flex-1 truncate font-medium text-foreground">
                    {a.label}
                  </span>
                  <span className="shrink-0 tabular-nums text-muted-foreground">{a.timeLabel}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
);

export default RoutineClockCard;
