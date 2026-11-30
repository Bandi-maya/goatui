"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SplitMate {
  id: string;
  name: string;
  /** Share amount. */
  share: number;
  paid: boolean;
}

export interface ExpenseSplitCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  title: string;
  mates?: readonly SplitMate[];
  defaultMates?: readonly SplitMate[];
  onMatesChange?: (mates: SplitMate[]) => void;
  formatPrice?: (n: number) => string;
  settleLabel?: string;
  settledLabel?: string;
  allSettledNote?: string;
}

/** A bill split where each person settles their own share. */
const ExpenseSplitCard = React.forwardRef<HTMLDivElement, ExpenseSplitCardProps>(
  (
    {
      title,
      mates,
      defaultMates = [],
      onMatesChange,
      formatPrice = (n) => n.toLocaleString("en-IN"),
      settleLabel = "Settle up",
      settledLabel = "Settled",
      allSettledNote = "Everyone has settled. All square.",
      className,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState<SplitMate[]>([...defaultMates]);
    const list = mates ? [...mates] : inner;
    const total = list.reduce((t, m) => t + m.share, 0);
    const left = list.filter((m) => !m.paid);
    const settle = (id: string) => {
      const next = list.map((m) => (m.id === id ? { ...m, paid: true } : m));
      if (!mates) setInner(next);
      onMatesChange?.(next);
    };
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <header className="flex items-baseline justify-between gap-2">
          <h3 className="truncate text-sm font-bold text-foreground">{title}</h3>
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
            {formatPrice(total)} - {list.length} ways
          </span>
        </header>
        <ul className="mt-2 divide-y divide-border">
          {list.map((m) => (
            <li key={m.id} className={cn("flex items-center gap-2.5 py-2.5", m.paid && "opacity-70")}>
              <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
              </span>
              <span className="min-w-0 flex-1">
                <strong className="block truncate text-xs font-semibold text-foreground">{m.name}</strong>
                <span className="text-[11px] tabular-nums text-muted-foreground">{formatPrice(m.share)}</span>
              </span>
              {m.paid ? (
                <span className="flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-[10px] font-bold text-primary">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                  {settledLabel}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => settle(m.id)}
                  className="flex h-11 shrink-0 items-center rounded-full border border-border px-3 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {settleLabel}
                </button>
              )}
            </li>
          ))}
        </ul>
        <p aria-live="polite" className="mt-2 text-[11px] text-muted-foreground">
          {left.length ? left.length + " left to settle: " + left.map((m) => m.name).join(", ") + "." : allSettledNote}
        </p>
      </div>
    );
  }
);
ExpenseSplitCard.displayName = "ExpenseSplitCard";

export { ExpenseSplitCard };
