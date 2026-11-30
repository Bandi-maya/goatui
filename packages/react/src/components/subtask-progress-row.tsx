"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface Subtask {
  id: string;
  title: string;
  done: boolean;
}

export interface SubtaskProgressRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  subtasks?: Subtask[];
  onToggle?: (id: string, done: boolean) => void;
  /** Show the fraction label. Default true. */
  showCount?: boolean;
}

const DEMO: Subtask[] = [
  { id: "1", title: "Schema", done: true },
  { id: "2", title: "API route", done: true },
  { id: "3", title: "UI wiring", done: false },
];

/** Subtask progress row: checklist with a progress bar and done count. */
export const SubtaskProgressRow = React.forwardRef<HTMLDivElement, SubtaskProgressRowProps>(function SubtaskProgressRow(
  { className, subtasks = DEMO, onToggle, showCount = true, ...props }, ref
) {
  const done = subtasks.filter((s) => s.done).length;
  const pct = subtasks.length ? Math.round((done / subtasks.length) * 100) : 0;
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <div className="flex items-center gap-2">
        <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Subtasks done" className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
          <div className={cn("h-full rounded-full transition-[width] duration-200 ease-out motion-reduce:transition-none", pct === 100 ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} />
        </div>
        {showCount && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{done}/{subtasks.length}</span>}
      </div>
      <ul className="mt-2 space-y-1">
        {subtasks.map((s) => (
          <li key={s.id} className="flex items-center gap-2">
            <button
              type="button"
              role="checkbox"
              aria-checked={s.done}
              aria-label={s.title}
              onClick={() => onToggle?.(s.id, !s.done)}
              className={cn(
                "flex size-4 shrink-0 items-center justify-center rounded border",
                s.done ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background",
                FOCUS_RING
              )}
            >
              {s.done && (
                <svg viewBox="0 0 24 24" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="3.5" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
            <span className={cn("min-w-0 flex-1 truncate text-xs", s.done ? "text-muted-foreground line-through" : "text-foreground")}>{s.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
});
