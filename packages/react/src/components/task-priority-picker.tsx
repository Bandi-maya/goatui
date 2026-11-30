"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export type TaskPriority = "urgent" | "high" | "medium" | "low";

export interface TaskPriorityPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: TaskPriority;
  defaultValue?: TaskPriority;
  onChange?: (priority: TaskPriority) => void;
}

const OPTIONS: { value: TaskPriority; label: string; cls: string; bars: number }[] = [
  { value: "urgent", label: "Urgent", cls: "text-destructive", bars: 4 },
  { value: "high", label: "High", cls: "text-warning", bars: 3 },
  { value: "medium", label: "Medium", cls: "text-primary", bars: 2 },
  { value: "low", label: "Low", cls: "text-muted-foreground", bars: 1 },
];

/** Task priority picker: segmented P-list with signal bars. */
export const TaskPriorityPicker = React.forwardRef<HTMLDivElement, TaskPriorityPickerProps>(function TaskPriorityPicker(
  { className, value, defaultValue = "medium", onChange, ...props }, ref
) {
  const [current, setCurrent] = useControllable<TaskPriority | undefined>(value, defaultValue, (v) => v !== undefined && onChange?.(v));
  return (
    <div ref={ref} role="radiogroup" aria-label="Priority" className={cn("inline-flex rounded-lg border border-border bg-card p-0.5", className)} {...props}>
      {OPTIONS.map((o) => {
        const active = current === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setCurrent(o.value)}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none",
              active ? cn("bg-muted", o.cls) : "text-muted-foreground hover:text-foreground",
              FOCUS_RING
            )}
          >
            <span aria-hidden="true" className="flex items-end gap-px">
              {[1, 2, 3, 4].map((b) => (
                <span key={b} className={cn("w-0.5 rounded-sm", b <= o.bars ? "bg-current" : "bg-current opacity-25")} style={{ height: 3 + b * 2 }} />
              ))}
            </span>
            {o.label}
          </button>
        );
      })}
    </div>
  );
});
