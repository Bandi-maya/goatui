"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/iot-utils";

export interface ScheduleRuleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  title: string;
  time: string;
  /** Active weekdays, 0 for Monday to 6 for Sunday. */
  days: readonly number[];
  enabled?: boolean;
  defaultEnabled?: boolean;
  onEnabledChange?: (enabled: boolean) => void;
}

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const FULL = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** A schedule rule with time, weekday dots and an on and off switch. */
const ScheduleRuleRow = React.forwardRef<HTMLDivElement, ScheduleRuleRowProps>(({ title, time, days, enabled, defaultEnabled = true, onEnabledChange, className, ...props }, ref) => {
  const [on, setOn] = useControllable(enabled, defaultEnabled, onEnabledChange);
  return (
    <div ref={ref} className={cn("flex w-full max-w-[420px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", !on && "opacity-70", className)} {...props}>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <strong className="truncate text-sm">{title}</strong>
          <span className="text-sm tabular-nums text-muted-foreground">{time}</span>
        </div>
        <ul aria-label={`Repeats ${days.map((d) => FULL[d]).join(", ") || "never"}`} className="mt-1 flex gap-1">
          {DAYS.map((d, i) => (
            <li key={i} aria-hidden="true" className={cn("grid size-5 place-items-center rounded-full text-[10px] font-bold", days.includes(i) ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground")}>{d}</li>
          ))}
        </ul>
      </div>
      <button type="button" role="switch" aria-checked={on} aria-label={`${title} schedule`} onClick={() => setOn(!on)} className={cn("relative grid h-11 w-14 shrink-0 place-items-center", focusRing, "rounded-full")}>
        <span aria-hidden="true" className={cn("h-7 w-12 rounded-full transition-colors motion-reduce:transition-none", on ? "bg-primary" : "bg-secondary")} />
        <span aria-hidden="true" className={cn("absolute size-5 rounded-full bg-background shadow transition-transform motion-reduce:transition-none", on ? "translate-x-2.5" : "-translate-x-2.5")} />
      </button>
    </div>
  );
});
ScheduleRuleRow.displayName = "ScheduleRuleRow";

export { ScheduleRuleRow };
