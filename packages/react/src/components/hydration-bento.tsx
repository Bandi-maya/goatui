"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoDropletIcon } from "./bento-shared";

export interface HydrationBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  /** Glasses per day. Default 8. */
  glasses?: number;
  /** ml per glass. Default 250. */
  glassMl?: number;
  goalMl?: number;
  /** Controlled fill count. */
  filled?: number;
  defaultFilled?: number;
  onFilledChange?: (filled: number) => void;
  boardTitle?: string;
  doneLabel?: string;
  streak?: string;
  streakDetail?: string;
  reminderTitle?: string;
  reminderText?: string;
  resetLabel?: string;
}

/** Hydration bento: tap a glass to log water, with progress bar, streak and reset. */
const HydrationBento = React.forwardRef<HTMLElement, HydrationBentoProps>(
  (
    {
      headerIcon = <BentoDropletIcon size={18} />,
      glasses = 8,
      glassMl = 250,
      goalMl = 2000,
      filled,
      defaultFilled = 3,
      onFilledChange,
      boardTitle = "Today, 250 ml a glass",
      doneLabel = "Goal reached, nicely done",
      streak = "6 days",
      streakDetail = "Best this month: 11 days",
      reminderTitle = "Reminder",
      reminderText = "Next nudge at 1:30 PM if nothing is logged by then.",
      resetLabel = "Reset day",
      className,
      ...props
    },
    ref
  ) => {
    const isControlled = filled !== undefined;
    const [internal, setInternal] = React.useState(defaultFilled);
    const current = isControlled ? (filled as number) : internal;
    const set = (v: number) => {
      if (!isControlled) setInternal(v);
      onFilledChange?.(v);
    };
    const had = current * glassMl;
    const pct = Math.min(100, Math.round((had / goalMl) * 100));
    return (
      <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Hydration tracker" {...props}>
        <div className={cn(BENTO_TILE, "flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2")}>
          <div className="flex min-w-0 items-center gap-3">
            {headerIcon && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{headerIcon}</span>}
            <span className="min-w-0">
              <span className="block text-sm font-bold text-foreground">{had} of {goalMl} ml</span>
              <span className="block truncate text-[11px] text-muted-foreground" aria-live="polite">
                {current >= glasses ? doneLabel : `${glasses - current} glasses to go`}
              </span>
            </span>
          </div>
          <span className="shrink-0 text-lg font-bold tabular-nums text-primary">{pct}%</span>
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4 sm:col-span-2")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{boardTitle}</span>
          <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Glasses drunk">
            {Array.from({ length: glasses }).map((_, i) => {
              const on = i < current;
              return (
                <button
                  key={i}
                  type="button"
                  aria-pressed={on}
                  aria-label={`Glass ${i + 1}${on ? ", logged" : ", tap to log"}`}
                  onClick={() => set(on ? i : i + 1)}
                  className={cn(
                    "flex h-11 w-9 items-center justify-center rounded-md border transition-all active:scale-95",
                    on ? "border-primary bg-primary/15 text-primary" : "border-border bg-background text-muted-foreground hover:bg-muted"
                  )}
                >
                  <BentoDropletIcon size={16} />
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
              <span className="block h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
            </span>
          </div>
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Streak</span>
          <p className="mt-1.5 text-lg font-bold tabular-nums text-foreground">{streak}</p>
          <p className="text-[11px] text-muted-foreground">{streakDetail}</p>
        </div>
        <div className={cn(BENTO_TILE, "flex min-w-0 flex-col justify-between gap-2 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{reminderTitle}</span>
          <p className="text-[11px] leading-relaxed text-muted-foreground">{reminderText}</p>
          <button
            type="button"
            onClick={() => set(0)}
            className="inline-flex w-fit items-center gap-1 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted"
          >
            {resetLabel}
          </button>
        </div>
      </section>
    );
  }
);
HydrationBento.displayName = "HydrationBento";

export { HydrationBento };
