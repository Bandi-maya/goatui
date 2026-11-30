"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface RoutineStepRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle" | "title"> {
  step?: number;
  title?: string;
  time?: string;
  done?: boolean;
  onToggle?: (done: boolean) => void;
}

/** Bath and routine step row: ordered bedtime-routine step with done toggle. */
export const RoutineStepRow = React.forwardRef<HTMLDivElement, RoutineStepRowProps>(function RoutineStepRow(
  { className, step = 2, title = "Bath", time = "6:30 PM", done = false, onToggle, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums", done ? "bg-success/10 text-success" : "bg-muted text-muted-foreground")} aria-hidden="true">
        {done ? <TickIcon size={11} /> : step}
      </span>
      <p className={cn("min-w-0 flex-1 break-words text-sm", done ? "text-muted-foreground line-through" : "text-foreground")}>{title}</p>
      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{time}</span>
      <button
        type="button"
        aria-pressed={done}
        onClick={() => onToggle?.(!done)}
        className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-medium transition-colors", done ? "bg-success/10 text-success" : "bg-primary/10 text-primary hover:bg-primary/20", FOCUS_RING)}
      >
        {done ? "Done" : "Mark done"}
      </button>
    </div>
  );
});
