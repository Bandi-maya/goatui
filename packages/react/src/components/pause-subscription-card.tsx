"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PauseDuration {
  id: string;
  months: number;
  label: string;
}

export interface PauseSubscriptionCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPause"> {
  durations?: PauseDuration[];
  keepNote?: string;
  onPause?: (durationId: string, resumeDate: Date) => void;
}

const DEFAULT_DURATIONS: PauseDuration[] = [
  { id: "pd-1", months: 1, label: "1 month" },
  { id: "pd-2", months: 2, label: "2 months" },
  { id: "pd-3", months: 3, label: "3 months" },
];

function resumeDate(months: number) {
  const d = new Date();
  d.setMonth(d.getMonth() + months);
  return d;
}

function formatDate(d: Date) {
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

const PauseSubscriptionCard = React.forwardRef<HTMLDivElement, PauseSubscriptionCardProps>(
  (
    {
      className,
      durations = DEFAULT_DURATIONS,
      keepNote = "Your data, projects and settings stay exactly as they are.",
      onPause,
      ...props
    },
    ref
  ) => {
    const [picked, setPicked] = React.useState(durations[0]?.id);
    const months = durations.find((d) => d.id === picked)?.months ?? 1;
    return (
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
          <h3 className="font-serif text-lg text-foreground">Pause instead</h3>
          <span className="rounded-full bg-warning/10 px-2 py-0.5 text-[11px] font-medium text-warning">No charges</span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">{keepNote}</p>
        <div role="radiogroup" aria-label="Pause duration" className="mt-3 grid grid-cols-3 gap-2">
          {durations.map((d) => {
            const on = picked === d.id;
            return (
              <label
                key={d.id}
                className={cn(
                  "cursor-pointer rounded-md border p-2 text-center transition-colors",
                  on ? "border-primary bg-primary/5" : "border-border hover:bg-muted"
                )}
              >
                <input
                  type="radio"
                  name="pause-duration"
                  checked={on}
                  onChange={() => setPicked(d.id)}
                  className="sr-only"
                />
                <span className="block text-sm font-medium text-foreground">{d.label}</span>
              </label>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Resumes automatically on{" "}
          <span className="font-medium text-foreground">{formatDate(resumeDate(months))}</span>.
        </p>
        <button
          type="button"
          onClick={() => picked && onPause?.(picked, resumeDate(months))}
          className="mt-3 w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Pause subscription
        </button>
      </div>
    );
  }
);
PauseSubscriptionCard.displayName = "PauseSubscriptionCard";

export { PauseSubscriptionCard };
