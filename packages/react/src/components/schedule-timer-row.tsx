"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Switch } from "./switch";
import { ClockIcon } from "../lib/icons";

export interface ScheduleTimerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  device?: string;
  timeLabel?: string;
  activeDays?: number[];
  countdownLabel?: string;
  enabled?: boolean;
  onToggle?: (enabled: boolean) => void;
  onEdit?: () => void;
}

const DAY_LETTERS = ["S", "M", "T", "W", "T", "F", "S"];

const ScheduleTimerRow = React.forwardRef<HTMLDivElement, ScheduleTimerRowProps>(
  ({ device = "Water heater", timeLabel = "7:00 AM", activeDays = [1, 2, 3, 4, 5], countdownLabel = "in 11h 24m", enabled = true, onToggle, onEdit, className, ...props }, ref) => {
    const [isOn, setIsOn] = React.useState(enabled);

    return (
      <div
        ref={ref}
        className={cn("flex w-full max-w-[380px] items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm", className)}
        {...props}
      >
        <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", isOn ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground")}>
          <ClockIcon className="h-4.5 w-4.5" />
        </span>
        <span className="min-w-0 flex-1">
          <button type="button" onClick={onEdit} className="block text-left" aria-label={`Edit schedule for ${device}`}>
            <span className="block truncate text-sm font-semibold">
              {device} - {timeLabel}
            </span>
          </button>
          <span className="mt-1 flex items-center gap-1">
            {DAY_LETTERS.map((d, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={cn(
                  "flex h-4.5 w-4.5 items-center justify-center rounded-full text-[9px] font-semibold",
                  activeDays.includes(i) ? (isOn ? "bg-primary text-primary-foreground" : "bg-muted-foreground/30 text-card") : "text-muted-foreground/50"
                )}
              >
                {d}
              </span>
            ))}
            <span className="ml-1 text-[10px] text-muted-foreground">{isOn ? countdownLabel : "Off"}</span>
          </span>
        </span>
        <Switch
          checked={isOn}
          onCheckedChange={(next) => {
            setIsOn(next);
            onToggle?.(next);
          }}
          aria-label={`Enable ${device} schedule`}
        />
      </div>
    );
  }
);
ScheduleTimerRow.displayName = "ScheduleTimerRow";

export { ScheduleTimerRow };
