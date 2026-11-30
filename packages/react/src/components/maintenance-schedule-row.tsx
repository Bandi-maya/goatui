"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/auto-utils";

export interface MaintenanceScheduleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  task: string;
  /** For example "Due at 45,000 km" or "Due 12 Mar". */
  due: string;
  overdue?: boolean;
  done?: boolean;
  defaultDone?: boolean;
  onDoneChange?: (done: boolean) => void;
}

/** A service item with a due label and a done checkbox. */
const MaintenanceScheduleRow = React.forwardRef<HTMLDivElement, MaintenanceScheduleRowProps>(({ task, due, overdue = false, done, defaultDone = false, onDoneChange, className, ...props }, ref) => {
  const [isDone, setDone] = useControllable(done, defaultDone, onDoneChange);
  return (
    <div ref={ref} className={cn("flex w-full max-w-[420px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <label className="relative grid size-11 shrink-0 cursor-pointer place-items-center">
        <input type="checkbox" checked={isDone} onChange={(e) => setDone(e.target.checked)} aria-label={`${task} done`} className={cn("size-5 cursor-pointer accent-primary", focusRing)} />
      </label>
      <div className="min-w-0 flex-1">
        <strong className={cn("block truncate text-sm", isDone && "text-muted-foreground line-through")}>{task}</strong>
        <span className={cn("text-xs", overdue && !isDone ? "font-semibold text-destructive" : "text-muted-foreground")}>{isDone ? "Done" : overdue ? `Overdue · ${due}` : due}</span>
      </div>
    </div>
  );
});
MaintenanceScheduleRow.displayName = "MaintenanceScheduleRow";

export { MaintenanceScheduleRow };
