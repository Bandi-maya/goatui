"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, ChevronRightIcon, SparklesIcon } from "../lib/icons";

export interface WelcomeTask {
  id: string;
  title: string;
  detail?: string;
  done?: boolean;
}

export interface WelcomeChecklistProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  userName?: string;
  greeting?: string;
  tasks?: WelcomeTask[];
  onToggle?: (id: string, done: boolean) => void;
  onOpenTask?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_TASKS: WelcomeTask[] = [
  { id: "profile", title: "Complete your profile", detail: "A photo and a title go a long way.", done: true },
  { id: "project", title: "Start your first project", detail: "Templates get you moving in minutes." },
  { id: "invite", title: "Invite a teammate", detail: "Everything is better with company." },
  { id: "explore", title: "Take the product tour", detail: "Two minutes, no homework." },
];

const WelcomeChecklist = React.forwardRef<HTMLDivElement, WelcomeChecklistProps>(
  ({ userName = "there", greeting = "Welcome", tasks = DEFAULT_TASKS, onToggle, onOpenTask, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [doneIds, setDoneIds] = React.useState<ReadonlySet<string>>(() => new Set(tasks.filter((t) => t.done).map((t) => t.id)));
    const doneCount = tasks.filter((t) => doneIds.has(t.id)).length;
    const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;
    const allDone = doneCount === tasks.length && tasks.length > 0;

    const R = 15.5;
    const C = 2 * Math.PI * R;

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-sm", className)} {...props}>
        <div className="flex items-center gap-4">
          <div className="relative h-12 w-12 shrink-0">
            <svg viewBox="0 0 40 40" className="h-12 w-12 -rotate-90">
              <circle cx="20" cy="20" r={R} fill="none" strokeWidth="3.5" className="stroke-muted" />
              <motion.circle
                cx="20" cy="20" r={R} fill="none" strokeWidth="3.5" strokeLinecap="round"
                className="stroke-primary"
                strokeDasharray={C}
                initial={false}
                animate={{ strokeDashoffset: C * (1 - pct / 100) }}
                transition={reduce ? { duration: 0 } : SPRING}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[11px] font-bold tabular-nums">{pct}%</span>
          </div>
          <div className="min-w-0">
            <p className="font-semibold tracking-tight">{greeting}, {userName}</p>
            <p className="text-xs text-muted-foreground">{allDone ? "Everything is set up. Nicely done." : `${doneCount} of ${tasks.length} starter tasks done.`}</p>
          </div>
        </div>

        <ol className="mt-4 grid gap-2">
          {tasks.map((t, i) => {
            const done = doneIds.has(t.id);
            return (
              <motion.li
                key={t.id}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...(reduce ? { duration: 0 } : SPRING), delay: reduce ? 0 : i * 0.04 }}
              >
                <div className={cn("flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors", done ? "border-border bg-muted/40" : "border-border hover:bg-muted/30")}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={done}
                    aria-label={`Mark "${t.title}" ${done ? "not done" : "done"}`}
                    onClick={() => {
                      const next = new Set(doneIds);
                      if (done) next.delete(t.id); else next.add(t.id);
                      setDoneIds(next);
                      onToggle?.(t.id, !done);
                    }}
                    className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-colors", done ? "border-success bg-success text-card" : "border-border bg-card text-muted-foreground")}
                  >
                    {done ? <CheckIcon className="h-3.5 w-3.5" /> : i + 1}
                  </button>
                  <button type="button" onClick={() => onOpenTask?.(t.id)} className="min-w-0 flex-1 text-left">
                    <span className={cn("block text-sm font-medium", done && "text-muted-foreground line-through")}>{t.title}</span>
                    {t.detail ? <span className="block text-xs text-muted-foreground">{t.detail}</span> : null}
                  </button>
                  <ChevronRightIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
                </div>
              </motion.li>
            );
          })}
        </ol>

        <AnimatePresence>
          {allDone ? (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={reduce ? { duration: 0 } : SPRING}
              className="mt-4 flex items-center gap-2 rounded-xl bg-success/10 px-3 py-2.5 text-sm font-medium text-success"
            >
              <SparklesIcon className="h-4 w-4" /> All set - you are ready to go.
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    );
  }
);
WelcomeChecklist.displayName = "WelcomeChecklist";

export { WelcomeChecklist };
