"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SavingsGoalCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  title: string;
  goal: number;
  saved?: number;
  defaultSaved?: number;
  onSavedChange?: (saved: number) => void;
  /** Quick-add amounts. Default [500, 1000, 2000]. */
  increments?: readonly number[];
  formatPrice?: (n: number) => string;
  reachedNote?: string;
}

/** A savings goal ring with quick-add buttons and a remaining readout. */
const SavingsGoalCard = React.forwardRef<HTMLDivElement, SavingsGoalCardProps>(
  (
    {
      title,
      goal,
      saved,
      defaultSaved = 0,
      onSavedChange,
      increments = [500, 1000, 2000],
      formatPrice = (n) => n.toLocaleString("en-IN"),
      reachedNote = "Goal reached.",
      className,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultSaved);
    const cur = Math.min(saved ?? inner, goal);
    const pct = goal > 0 ? Math.min(100, (cur / goal) * 100) : 0;
    const C = 2 * Math.PI * 52;
    const add = (amt: number) => {
      const next = Math.min(goal, cur + amt);
      if (saved === undefined) setInner(next);
      onSavedChange?.(next);
    };
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <header className="flex items-baseline justify-between gap-2">
          <h3 className="truncate text-sm font-bold text-foreground">{title}</h3>
          <span className="flex shrink-0 items-center gap-1 text-[11px] text-muted-foreground">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 5c-1.5 0-2.8 1-3.5 2.5-2.3-.5-4.3.5-5.5 2.5L6 10c-2 0-3 1.5-3 3 0 .3 0 .7.2 1L5 16v2a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h4v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-2.2c1.9-.8 3-2.6 3-4.8v-.5c.6-.5 1-1.2 1-2 0-.3 0-.6-.1-.9.5-.7 1.1-1.6 1.1-2.6 0-.5-.4-1-1-1z" /></svg>
            Goal {formatPrice(goal)}
          </span>
        </header>
        <div className="relative mx-auto mt-2 h-32 w-32">
          <svg viewBox="0 0 120 120" role="img" aria-label={Math.round(pct) + " percent saved"} className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r="52" fill="none" strokeWidth="10" className="stroke-muted" />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C * (1 - pct / 100)}
              className="stroke-primary transition-[stroke-dashoffset] duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <strong className="text-xl font-black tabular-nums text-foreground">{Math.round(pct)}%</strong>
            <span className="text-[11px] tabular-nums text-muted-foreground">{formatPrice(cur)}</span>
          </div>
        </div>
        <div className="mt-2 flex gap-1.5">
          {increments.map((a) => (
            <button
              key={a}
              type="button"
              disabled={cur >= goal}
              onClick={() => add(a)}
              className="flex h-11 flex-1 items-center justify-center gap-1 rounded-md border border-border text-[11px] font-semibold text-foreground transition-colors hover:bg-muted disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
              {formatPrice(a)}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-2 text-[11px] text-muted-foreground">
          {cur >= goal ? reachedNote : formatPrice(goal - cur) + " to go."}
        </p>
      </div>
    );
  }
);
SavingsGoalCard.displayName = "SavingsGoalCard";

export { SavingsGoalCard };
