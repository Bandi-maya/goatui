"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StatusChip } from "../lib/table-shared";
import { FOCUS_RING } from "./check-box";

export interface AssignRow {
  task: string;
  /** Index into options currently assigned. */
  owner: number;
}

export interface SegmentedAssignTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: string[];
  value?: Record<string, number>;
  defaultValue?: AssignRow[];
  onValueChange?: (assignment: Record<string, number>) => void;
}

const DEMO_OPTIONS = ["Design", "Eng", "QA"];
const DEMO_ROWS: AssignRow[] = [
  { task: "Radius audit", owner: 0 },
  { task: "Spring presets", owner: 1 },
  { task: "Table family", owner: 1 },
  { task: "A11y pass", owner: 2 },
];

/** One animated segmented control per row to assign an owner. */
const SegmentedAssignTable = React.forwardRef<HTMLDivElement, SegmentedAssignTableProps>(
  ({ options = DEMO_OPTIONS, value, defaultValue = DEMO_ROWS, onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<Record<string, number>>(Object.fromEntries(defaultValue.map((r) => [r.task, r.owner])));
    const assign = value ?? inner;
    const tasks = value ? Object.keys(value) : defaultValue.map((r) => r.task);
    const setAssign = (task: string, i: number) => {
      const next = { ...assign, [task]: i };
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    return (
      <div ref={ref} className={cn("w-full overflow-x-auto rounded-xl border border-border bg-card", className)} {...props}>
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <th className="px-3 py-2.5">Task</th>
              <th className="px-3 py-2.5">Assign to</th>
              <th className="px-3 py-2.5 text-right">Current</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {tasks.map((task) => {
              const idx = assign[task] ?? 0;
              return (
                <tr key={task} className="transition-colors hover:bg-muted/40">
                  <td className="px-3 py-2.5"><strong className="font-semibold text-foreground">{task}</strong></td>
                  <td className="px-3 py-2.5">
                    <span role="group" aria-label={`Assign ${task}`} className="relative inline-flex rounded-lg bg-muted p-0.5">
                      <span
                        aria-hidden
                        className="absolute top-0.5 bottom-0.5 rounded-md bg-card shadow-sm transition-[left] duration-200 ease-out"
                        style={{ left: `calc(${(idx * 100) / options.length}% + 2px)`, width: `calc(${100 / options.length}% - 4px)` }}
                      />
                      {options.map((o, i) => (
                        <button
                          key={o}
                          type="button"
                          aria-pressed={i === idx}
                          onClick={() => setAssign(task, i)}
                          className={cn(
                            "relative z-10 min-h-[32px] rounded-md px-2.5 text-[11px] font-semibold transition-colors",
                            i === idx ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                            FOCUS_RING
                          )}
                        >
                          {o}
                        </button>
                      ))}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <StatusChip tone="accent">{options[idx]}</StatusChip>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }
);
SegmentedAssignTable.displayName = "SegmentedAssignTable";

export { SegmentedAssignTable };
