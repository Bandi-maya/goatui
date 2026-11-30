"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ApiarySeason = "spring" | "summer" | "autumn" | "winter";

export interface SeasonalTaskRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Task text. */
  task: string;
  /** Season the task belongs to. */
  season: ApiarySeason;
  /** Due text, for example By mid May. */
  due?: string;
  /** Controlled done state. */
  done?: boolean;
  /** Initial done state when uncontrolled. */
  defaultDone?: boolean;
  /** Called when the done state changes. */
  onDoneChange?: (done: boolean) => void;
}

/** A seasonal task row. A checkbox button, the task with its season in words and an optional due text, and a state in words (Done, To do). Controlled or uncontrolled. */
const SeasonalTaskRow = React.forwardRef<HTMLDivElement, SeasonalTaskRowProps>(({ task, season, due, done, defaultDone = false, onDoneChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultDone);
  const on = done ?? inner;
  const flip = () => { const n = !on; if (done === undefined) setInner(n); onDoneChange?.(n); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border-2 bg-card p-2.5", on ? "border-success" : "border-border", className)} {...props}>
      <button type="button" role="checkbox" aria-checked={on} aria-label={`${task}, ${on ? "done" : "to do"}`} onClick={flip} className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-success bg-success text-background" : "border-foreground bg-card")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</button>
      <div className="min-w-0 flex-1"><p className={cn("break-words text-sm font-semibold text-foreground", on && "line-through decoration-2")}>{task}</p><p className="text-xs capitalize text-muted-foreground">{season}{due ? `, ${due}` : ""}</p></div>
      <p role="status" className="shrink-0 whitespace-nowrap text-xs font-semibold text-foreground">{on ? "Done" : "To do"}</p>
    </div>
  );
});
SeasonalTaskRow.displayName = "SeasonalTaskRow";

export { SeasonalTaskRow };
