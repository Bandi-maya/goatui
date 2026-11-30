"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";
import { TimeInput } from "./time-input";

export interface TimeRange {
  start: string;
  end: string;
}

export interface TimeRangeInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: TimeRange;
  defaultValue?: TimeRange;
  onValueChange?: (value: TimeRange) => void;
  minuteStep?: number;
  hourCycle?: 12 | 24;
}

/** Start and end time. Shows an error when the end is not after the start. */
const TimeRangeInput = React.forwardRef<HTMLDivElement, TimeRangeInputProps>(({ value, defaultValue, onValueChange, minuteStep, hourCycle, className, ...props }, ref) => {
  const [v, setV] = useControllable<TimeRange>(value, defaultValue ?? { start: "", end: "" }, onValueChange);
  const invalid = !!v.start && !!v.end && v.end <= v.start;
  const id = React.useId();
  return (
    <div ref={ref} className={cn("flex flex-col gap-2", className)} {...props}>
      <div className="flex flex-wrap items-center gap-3" aria-describedby={invalid ? id : undefined}>
        <TimeInput label="Start" value={v.start} onValueChange={(s) => setV({ ...v, start: s })} minuteStep={minuteStep} hourCycle={hourCycle} />
        <span aria-hidden className="text-muted-foreground">
          to
        </span>
        <TimeInput label="End" value={v.end} onValueChange={(s) => setV({ ...v, end: s })} minuteStep={minuteStep} hourCycle={hourCycle} />
      </div>
      {invalid && (
        <p id={id} role="alert" className="text-xs text-destructive">
          End time must be after the start time.
        </p>
      )}
    </div>
  );
});
TimeRangeInput.displayName = "TimeRangeInput";
export { TimeRangeInput };
