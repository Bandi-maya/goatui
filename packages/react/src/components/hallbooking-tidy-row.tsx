"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HallbookingTidyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Clear-down tasks. */
  tasks: HallbookingTask[];
}

export interface HallbookingTask {
  id: string;
  /** Task as written. */
  label: string;
  /** Whether the task is done. */
  done: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A clear-down tasks row. Tasks in two columns, each with a square that holds a tick when done and stays empty when not, and a line in words (3 of 5 tasks done, or All 5 tasks done). States are props from the desk, nothing is advised. */
const HallbookingTidyRow = React.forwardRef<HTMLDivElement, HallbookingTidyRowProps>(({ tasks, className, ...props }, ref) => {
  const n = tasks.filter((c) => c.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-1">{tasks.map((c) => (<li key={c.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span aria-hidden className={cn("inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-md border-2 border-foreground", c.done ? "bg-card" : "border-dashed")}>{c.done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span>{`${c.label}, ${c.done ? "done" : "not done"}`}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === tasks.length ? `All ${plural(tasks.length, "task")} done` : `${n} of ${plural(tasks.length, "task")} done`}</p>
    </div>
  );
});
HallbookingTidyRow.displayName = "HallbookingTidyRow";

export { HallbookingTidyRow };
