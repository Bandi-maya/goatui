"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronLeftIcon, ChevronRightIcon, TONE_DOT_MAP, type StatusTone } from "../lib/table-shared";
import { FOCUS_RING } from "./check-box";

export interface KanbanTask {
  id: string | number;
  title: string;
  tag: string;
  /** Index of the column the task sits in. */
  col: number;
}

export interface KanbanColumn {
  name: string;
  tone?: StatusTone;
}

export interface KanbanPipelineTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  columns?: KanbanColumn[];
  value?: KanbanTask[];
  defaultValue?: KanbanTask[];
  onValueChange?: (tasks: KanbanTask[]) => void;
}

const DEMO_COLUMNS: KanbanColumn[] = [
  { name: "Backlog", tone: "muted" },
  { name: "In progress", tone: "accent" },
  { name: "Done", tone: "success" },
];
const DEMO_TASKS: KanbanTask[] = [
  { id: 1, title: "Audit radius scale", tag: "Design", col: 0 },
  { id: 2, title: "Draft v2 tokens", tag: "Tokens", col: 0 },
  { id: 3, title: "Spring presets", tag: "Motion", col: 1 },
  { id: 4, title: "Table family spec", tag: "Spec", col: 1 },
  { id: 5, title: "Ship Buttons 30", tag: "Release", col: 2 },
];

/** Column board where cards move one column left or right with buttons. */
const KanbanPipelineTable = React.forwardRef<HTMLDivElement, KanbanPipelineTableProps>(
  ({ columns = DEMO_COLUMNS, value, defaultValue = DEMO_TASKS, onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<KanbanTask[]>(defaultValue);
    const tasks = value ?? inner;
    const move = (id: string | number, delta: number) => {
      const next = tasks.map((t) =>
        t.id === id ? { ...t, col: Math.min(columns.length - 1, Math.max(0, t.col + delta)) } : t
      );
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    return (
      <div ref={ref} className={cn("grid w-full grid-cols-1 gap-3 sm:grid-cols-3", className)} {...props}>
        {columns.map((col, ci) => {
          const inCol = tasks.filter((t) => t.col === ci);
          return (
            <div key={col.name} aria-label={col.name} className="rounded-xl border border-border bg-card p-3">
              <header className="mb-2 flex items-center justify-between">
                <h3 className="flex items-center gap-1.5 text-[13px] font-bold text-foreground">
                  <span aria-hidden className={cn("inline-block size-2 rounded-full", TONE_DOT_MAP[col.tone ?? "muted"])} />
                  {col.name}
                </h3>
                <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold tabular-nums text-muted-foreground">{inCol.length}</span>
              </header>
              <div className="grid gap-2">
                {inCol.map((t) => (
                  <article key={t.id} className="rounded-lg border border-border bg-background p-2.5">
                    <h4 className="text-[13px] font-semibold text-foreground">{t.title}</h4>
                    <footer className="mt-1.5 flex items-center justify-between">
                      <span className="text-[11px] text-muted-foreground">{t.tag}</span>
                      <span className="flex gap-1">
                        <button
                          type="button"
                          aria-label={`Move ${t.title} left`}
                          disabled={ci === 0}
                          onClick={() => move(t.id, -1)}
                          className={cn("grid size-7 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30", FOCUS_RING)}
                        >
                          <ChevronLeftIcon size={13} />
                        </button>
                        <button
                          type="button"
                          aria-label={`Move ${t.title} right`}
                          disabled={ci === columns.length - 1}
                          onClick={() => move(t.id, 1)}
                          className={cn("grid size-7 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30", FOCUS_RING)}
                        >
                          <ChevronRightIcon size={13} />
                        </button>
                      </span>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  }
);
KanbanPipelineTable.displayName = "KanbanPipelineTable";

export { KanbanPipelineTable };
