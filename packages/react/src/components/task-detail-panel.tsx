"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface Subtask { id: string; title: string; done: boolean }

export interface TaskDetailPanelProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onChange"> {
  issueKey: string;
  title: string;
  description?: string;
  status: string;
  /** Controlled subtasks. */
  subtasks?: Subtask[];
  defaultSubtasks?: Subtask[];
  onSubtasksChange?: (subtasks: Subtask[]) => void;
  onClose?: () => void;
}

/** A task detail side panel: key, title, status pill, description, and a subtask checklist with a done counter. Escape calls onClose. */
const TaskDetailPanel = React.forwardRef<HTMLElement, TaskDetailPanelProps>(({ issueKey, title, description, status, subtasks, defaultSubtasks = [], onSubtasksChange, onClose, className, ...props }, ref) => {
  const [subs, setSubs] = useControllable(subtasks, defaultSubtasks, onSubtasksChange);
  const done = subs.filter((s) => s.done).length;
  return (
    <aside ref={ref} aria-label={issueKey + " details"} onKeyDown={(e) => { if (e.key === "Escape") onClose?.(); }} className={cn("w-80 max-w-full rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-center justify-between gap-2"><span className="font-mono text-xs text-muted-foreground">{issueKey}</span><span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium">{status}</span>
        {onClose && <button type="button" aria-label="Close details" onClick={onClose} className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">x</button>}</div>
      <h3 className="m-0 mt-1 text-base font-semibold">{title}</h3>
      {description && <p className="m-0 mt-2 text-sm leading-5 text-muted-foreground">{description}</p>}
      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground"><span>Subtasks</span><span className="tabular-nums">{done}/{subs.length}</span></div>
      <ul className="m-0 mt-1 list-none p-0">
        {subs.map((s) => (
          <li key={s.id}><label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-full px-2 text-sm [@media(hover:hover)]:hover:bg-muted">
            <input type="checkbox" checked={s.done} onChange={() => setSubs(subs.map((x) => (x.id === s.id ? { ...x, done: !x.done } : x)))} className="h-5 w-5 shrink-0 rounded-full accent-[hsl(var(--primary))]" />
            <span className={cn("min-w-0 flex-1", s.done && "text-muted-foreground line-through")}>{s.title}</span>
          </label></li>
        ))}
      </ul>
    </aside>
  );
});
TaskDetailPanel.displayName = "TaskDetailPanel";

export { TaskDetailPanel };
