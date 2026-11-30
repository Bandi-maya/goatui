"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoTickIcon, BentoStarIcon, BentoUsersIcon } from "./bento-shared";

export interface BentoDashboardTask {
  label: string;
  done?: boolean;
}

export interface BentoDashboardProps extends React.ComponentPropsWithoutRef<"section"> {
  /** Bar heights (0-100). */
  bars?: number[];
  /** Index of the highlighted bar. Default: second to last. */
  highlightBar?: number;
  chartLabel?: string;
  chartDelta?: string;
  chartValue?: string;
  tasks?: BentoDashboardTask[];
  tasksTitle?: string;
  /** Progress 0-1 for the task meter. Default: share of done tasks. */
  progress?: number;
  progressHint?: string;
  rating?: string;
  ratingLabel?: string;
  ratingIcon?: React.ReactNode;
  members?: string;
  membersLabel?: string;
  membersIcon?: React.ReactNode;
}

const DEFAULT_TASKS: BentoDashboardTask[] = [
  { label: "Review new button pack", done: true },
  { label: "Theme audit, dark pass", done: true },
  { label: "Ship gallery family", done: false },
  { label: "Record demo videos", done: false },
];

/** Mini product dashboard bento: bar chart, task list, rating and member tiles. */
const BentoDashboard = React.forwardRef<HTMLElement, BentoDashboardProps>(
  (
    {
      bars = [42, 68, 55, 80, 62, 92, 74],
      highlightBar,
      chartLabel = "Weekly copies",
      chartDelta = "+18%",
      chartValue = "86,210",
      tasks = DEFAULT_TASKS,
      tasksTitle = "Today",
      progress,
      progressHint = "Half way there",
      rating = "4.9",
      ratingLabel = "2.1k reviews",
      ratingIcon = <BentoStarIcon />,
      members = "12.4k",
      membersLabel = "builders",
      membersIcon = <BentoUsersIcon />,
      className,
      ...props
    },
    ref
  ) => {
    const hl = highlightBar ?? bars.length - 2;
    const pct = progress ?? (tasks.length ? tasks.filter((t) => t.done).length / tasks.length : 0);
    return (
      <section ref={ref} className={cn("w-full max-w-3xl select-none", className)} aria-label="Dashboard bento" {...props}>
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          <article className={cn(BENTO_TILE, "col-span-2 p-4 sm:p-5")}>
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">{chartLabel}</p>
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">{chartDelta}</span>
            </div>
            <p className="mt-1 text-2xl font-black tabular-nums text-foreground">{chartValue}</p>
            <div className="mt-3 flex h-16 items-end gap-1.5">
              {bars.map((h, i) => (
                <div key={i} className={cn("flex-1 rounded-t", i === hl ? "bg-primary" : "bg-primary/25")} style={{ height: `${h}%` }} />
              ))}
            </div>
          </article>
          <article className={cn(BENTO_TILE, "col-span-2 row-span-2 p-4 sm:p-5")}>
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-foreground">{tasksTitle}</p>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                {tasks.filter((t) => t.done).length}/{tasks.length}
              </span>
            </div>
            <ul className="mt-3 space-y-2">
              {tasks.map((t) => (
                <li key={t.label} className="flex items-center gap-2.5 text-sm">
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                      t.done ? "border-primary bg-primary text-primary-foreground" : "border-border"
                    )}
                  >
                    {t.done && <BentoTickIcon size={11} />}
                  </span>
                  <span className={t.done ? "text-muted-foreground line-through" : "text-foreground"}>{t.label}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-primary" style={{ width: `${Math.round(pct * 100)}%` }} />
            </div>
            <p className="mt-1.5 text-[11px] text-muted-foreground">{progressHint}</p>
          </article>
          <article className={cn(BENTO_TILE, "flex items-center gap-3 p-4")}>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
              {ratingIcon}
            </span>
            <div>
              <p className="text-sm font-black tabular-nums text-foreground">{rating}</p>
              <p className="text-[11px] text-muted-foreground">{ratingLabel}</p>
            </div>
          </article>
          <article className={cn(BENTO_TILE, "flex items-center gap-3 p-4")}>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{membersIcon}</span>
            <div>
              <p className="text-sm font-black tabular-nums text-foreground">{members}</p>
              <p className="text-[11px] text-muted-foreground">{membersLabel}</p>
            </div>
          </article>
        </div>
      </section>
    );
  }
);
BentoDashboard.displayName = "BentoDashboard";

export { BentoDashboard };
