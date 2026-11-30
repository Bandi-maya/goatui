"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DiffRow {
  key: string;
  before: string;
  after: string;
}

export interface DiffGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  rows: readonly DiffRow[];
  title?: string;
  /** Hide rows that did not change. */
  changesOnly?: boolean;
  defaultChangesOnly?: boolean;
  onChangesOnlyChange?: (value: boolean) => void;
}

/** Two snapshots compared row by row. Changed rows strike the old value and mark the new one. */
export const DiffGrid = React.forwardRef<HTMLDivElement, DiffGridProps>(
  ({ rows, title = "Changes", changesOnly, defaultChangesOnly = false, onChangesOnlyChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultChangesOnly);
    const only = changesOnly ?? inner;
    const changed = rows.filter((r) => r.before !== r.after);
    const shown = only ? changed : rows;
    return (
      <div ref={ref} className={cn("w-fit min-w-0 max-w-full rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
        <div className="flex items-center justify-between gap-4">
          <h3 className="m-0 text-sm font-semibold">{title}</h3>
          <button type="button" aria-pressed={only} onClick={() => { if (changesOnly === undefined) setInner(!only); onChangesOnlyChange?.(!only); }} className={cn("h-11 rounded-full border px-3 text-xs font-medium transition-[transform,background-color] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", only ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground")}>
            {only ? "Changes only" : "All rows"}
          </button>
        </div>
        <p className="m-0 text-xs text-muted-foreground">{changed.length} of {rows.length} changed</p>
        <ul className="m-0 mt-2 grid list-none gap-0.5 p-0">
          {shown.map((r) => {
            const c = r.before !== r.after;
            return (
              <li key={r.key} className={cn("flex min-h-11 flex-wrap items-center justify-between gap-x-6 rounded-xl px-3 py-1 text-sm", c && "bg-muted")}>
                <span className="text-muted-foreground">{r.key}</span>
                <span className="flex items-center gap-2 whitespace-nowrap tabular-nums">
                  {c ? (
                    <>
                      <s className="text-muted-foreground"><span className="sr-only">was </span>{r.before}</s>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="text-muted-foreground"><path d="m9 6 6 6-6 6" /></svg>
                      <b className="font-semibold text-primary"><span className="sr-only">now </span>{r.after}</b>
                    </>
                  ) : (
                    <span>{r.after}</span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  },
);
DiffGrid.displayName = "DiffGrid";
