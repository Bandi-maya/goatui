"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import { CheckMark, daysBetween, initials, ring } from "./crm-bits";

export interface NextStepRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  step: string;
  owner: string;
  /** Due date, YYYY-MM-DD. */
  due: string;
  done?: boolean;
  defaultDone?: boolean;
  onDoneChange?: (done: boolean) => void;
  /** Pass a fixed date for tests or server rendering. Defaults to now. */
  today?: Date | string;
}

/** A follow-up task on an account: a round check, the step, who owns it and when it is due. Open steps past their date turn red and say how late they are. */
const NextStepRow = React.forwardRef<HTMLDivElement, NextStepRowProps>(({ step, owner, due, done, defaultDone = false, onDoneChange, today, className, ...props }, ref) => {
  const [d, setD] = useControllable<boolean>(done, defaultDone, onDoneChange);
  const diff = daysBetween(today ?? new Date(), due);
  const label = diff < 0 ? Math.abs(diff) + (Math.abs(diff) === 1 ? " day late" : " days late") : diff === 0 ? "Due today" : diff === 1 ? "Due tomorrow" : "Due in " + diff + " days";
  return (
    <div ref={ref} className={cn("flex w-[30rem] max-w-full items-center gap-1", className)} {...props}>
      <button type="button" role="checkbox" aria-checked={d} aria-label={"Mark done: " + step} onClick={() => setD(!d)} className={cn("inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full", ring)}>
        <span aria-hidden className={cn("inline-flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors duration-150", d ? "border-transparent bg-emerald-500 text-white" : "border-border")}>{d && <CheckMark className="h-3.5 w-3.5" />}</span>
      </button>
      <div className="min-w-0 flex-1">
        <p className={cn("m-0 truncate text-sm font-medium", d ? "text-muted-foreground line-through" : "text-foreground")}>{step}</p>
        <p className="m-0 mt-0.5 flex items-center gap-2 text-xs text-muted-foreground"><span aria-hidden className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-foreground">{initials(owner)}</span><span className="truncate">{owner}</span></p>
      </div>
      <time dateTime={due} className={cn("shrink-0 rounded-full px-3 py-1 text-xs font-medium tabular-nums", !d && diff < 0 ? "bg-red-500/15 text-red-700 dark:text-red-300" : "bg-muted text-muted-foreground")}>{d ? "Done" : label}</time>
    </div>
  );
});
NextStepRow.displayName = "NextStepRow";
export { NextStepRow };
