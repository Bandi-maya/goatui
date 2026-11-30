"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ChecklistTask {
  id: string;
  label: string;
  done: boolean;
}

export interface ChecklistMonthRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** Month group heading, for example 6 months out. */
  month: string;
  tasks?: readonly ChecklistTask[];
  defaultTasks?: readonly ChecklistTask[];
  onTasksChange?: (tasks: ChecklistTask[]) => void;
  /** Start opened. */
  defaultOpen?: boolean;
}

/** A checklist month group row. A header button with the month, a done count in words (3 of 5 done) and a bar, that opens a list of tasks with checkboxes. A group with every task ticked says All done. */
const ChecklistMonthRow = React.forwardRef<HTMLDivElement, ChecklistMonthRowProps>(({ month, tasks, defaultTasks = [], onTasksChange, defaultOpen = false, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<ChecklistTask[]>([...defaultTasks]);
  const [open, setOpen] = React.useState(defaultOpen);
  const id = React.useId();
  const list = tasks ?? inner;
  const done = list.filter((t) => t.done).length;
  const toggle = (tid: string) => { const n = list.map((t) => (t.id === tid ? { ...t, done: !t.done } : t)); if (tasks === undefined) setInner(n); onTasksChange?.(n); };
  const all = list.length > 0 && done === list.length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card", className)} {...props}>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="flex min-h-14 w-full items-center gap-3 rounded-md px-3 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-foreground">{month}</span>
          <span className="block text-xs text-muted-foreground">{all ? "All done" : `${done} of ${list.length} done`}</span>
          <span aria-hidden className="mt-1 block h-1.5 overflow-hidden rounded-sm border border-border bg-muted"><span className="block h-full bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${list.length ? (done / list.length) * 100 : 0}%` }} /></span>
        </span>
        <svg aria-hidden viewBox="0 0 20 20" className={cn("h-4 w-4 shrink-0 text-foreground transition-transform duration-200 ease-out", open && "rotate-90")} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4l6 6-6 6" /></svg>
      </button>
      {open && (
        <ul id={id} className="flex flex-col gap-1 border-t border-border p-2">
          {list.map((t) => (
            <li key={t.id}>
              <button type="button" role="checkbox" aria-checked={t.done} onClick={() => toggle(t.id)} className="flex min-h-10 w-full items-center gap-2.5 rounded-md px-2 text-left text-sm text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1">
                <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border-2 border-foreground", t.done && "bg-foreground text-background")}>{t.done && <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
                <span className={cn("break-words", t.done && "text-muted-foreground line-through")}>{t.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
ChecklistMonthRow.displayName = "ChecklistMonthRow";

export { ChecklistMonthRow };
