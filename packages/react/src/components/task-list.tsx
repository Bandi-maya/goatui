"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, FlagIcon, CalendarIcon } from "../lib/icons";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";

export interface TaskItem {
  id: string | number;
  title: string;
  due?: string; // short label, e.g. "Today", "Nov 30"
  priority?: "high" | "medium" | "low";
  assignee?: string; // name; initials are rendered
  done?: boolean;
  overdue?: boolean;
}

export interface TaskListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  tasks?: TaskItem[];
  title?: string;
  onChange?: (tasks: TaskItem[]) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.96 };

const PRIORITY: Record<string, string> = {
  high: "border-destructive/50 bg-destructive/10 text-destructive",
  medium: "border-warning/50 bg-warning/10 text-warning",
  low: "border-border bg-muted text-muted-foreground",
};

const FILTERS = ["All", "Open", "Done"] as const;
type Filter = (typeof FILTERS)[number];

function defaultTasks(): TaskItem[] {
  return [
    { id: 1, title: "Audit table padding at 360px", due: "Today", priority: "high", assignee: "Bandi", done: false },
    { id: 2, title: "Ship availability picker docs", due: "Nov 29", priority: "medium", assignee: "Priya", done: false },
    { id: 3, title: "Fix kanban card drag on touch", due: "Nov 27", priority: "high", assignee: "Arjun", done: false, overdue: true },
    { id: 4, title: "Regenerate registry index", due: "Nov 26", priority: "low", assignee: "Bandi", done: true },
    { id: 5, title: "Record month picker video", due: "Nov 30", priority: "medium", assignee: "Sara", done: false },
  ];
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const TaskList = React.forwardRef<HTMLDivElement, TaskListProps>(
  (
    {
      className,
      tasks: tasksProp = defaultTasks(),
      title = "Sprint tasks",
      onChange,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [tasks, setTasks] = React.useState(tasksProp);
    const [filter, setFilter] = React.useState<Filter>("All");

    const toggle = (id: string | number) => {
      setTasks((prev) => {
        const next = prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
        onChange?.(next);
        return next;
      });
    };

    const visible = tasks.filter((t) =>
      filter === "All" ? true : filter === "Done" ? t.done : !t.done
    );
    const openCount = tasks.filter((t) => !t.done).length;

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-2.5 sm:mb-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
          <div className="flex min-w-0 items-baseline gap-2">
            <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
            <span className="text-[10px] sm:text-[11px] tabular-nums text-muted-foreground">
              {openCount} open
            </span>
          </div>
          <div className="flex items-center gap-0.5 rounded-full border border-border bg-muted/50 p-0.5">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={cn(
                  "rounded-full px-2 py-0.5 text-[9px] sm:text-[10px] font-bold outline-none transition-colors duration-150",
                  "focus-visible:ring-2 focus-visible:ring-ring",
                  filter === f
                    ? "bg-card text-foreground shadow-[0_1px_2px_rgba(16,24,40,0.08)]"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <ul className="space-y-1.5">
          <AnimatePresence initial={false}>
            {visible.map((task) => (
              <motion.li
                key={task.id}
                layout={reduceMotion ? false : "position"}
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className={cn(
                  "flex items-center gap-2 rounded-md border border-border px-2 py-1.5 sm:px-2.5 sm:py-2 transition-colors duration-150",
                  task.done ? "bg-muted/40" : "bg-card hover:bg-muted/40"
                )}
              >
                <motion.button
                  type="button"
                  whileTap={reduceMotion ? undefined : TAP}
                  onClick={() => toggle(task.id)}
                  aria-pressed={!!task.done}
                  aria-label={task.done ? `Reopen ${task.title}` : `Complete ${task.title}`}
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-ring",
                    task.done
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-muted-foreground/40 text-transparent hover:border-primary"
                  )}
                >
                  <CheckIcon className="h-[11px] w-[11px]" strokeWidth={3} />
                </motion.button>
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "text-[11px] sm:text-xs font-semibold leading-snug",
                      task.done ? "text-muted-foreground line-through" : "text-foreground"
                    )}
                  >
                    {task.title}
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    {task.priority && (
                      <span
                        className={cn(
                          "flex items-center gap-0.5 rounded-full border px-1.5 py-px text-[8px] sm:text-[9px] font-bold uppercase tracking-wide",
                          PRIORITY[task.priority]
                        )}
                      >
                        <FlagIcon className="h-2 w-2" strokeWidth={2.5} />
                        {task.priority}
                      </span>
                    )}
                    {task.due && (
                      <span className="flex items-center gap-0.5 whitespace-nowrap text-[9px] sm:text-[10px] tabular-nums text-muted-foreground">
                        <CalendarIcon className="h-[9px] w-[9px]" strokeWidth={2} />
                        {task.due}
                      </span>
                    )}
                    {task.overdue && !task.done && (
                      <span className="whitespace-nowrap rounded-full border border-destructive/50 bg-destructive/10 px-1.5 py-px text-[8px] sm:text-[9px] font-bold uppercase tracking-wide text-destructive">
                        Overdue
                      </span>
                    )}
                  </div>
                </div>
                {task.assignee && (
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[9px] font-bold text-primary"
                    title={task.assignee}
                  >
                    {initials(task.assignee)}
                  </span>
                )}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {visible.length === 0 && (
          <p className="rounded-md border border-dashed border-border px-2.5 py-3 text-center text-[11px] sm:text-xs text-muted-foreground">
            Nothing here
          </p>
        )}
      </div>
    );
  }
);
TaskList.displayName = "TaskList";

export { TaskList };
export default TaskList;
