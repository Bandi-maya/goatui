"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AgendaItem {
  id?: string;
  time: string;
  title: string;
  where?: string;
}

export interface AgendaDay {
  label: string;
  items: readonly AgendaItem[];
}

export interface EventAgendaCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  title?: string;
  days: readonly AgendaDay[];
  day?: string;
  defaultDay?: string;
  onDayChange?: (day: string) => void;
  doneLabel?: string;
  undoLabel?: string;
}

/** A day-tabbed agenda where items can be marked done and reset. */
const EventAgendaCard = React.forwardRef<HTMLDivElement, EventAgendaCardProps>(
  ({ title = "Agenda", days, day, defaultDay, onDayChange, doneLabel = "Done", undoLabel = "Undo", className, ...props }, ref) => {
    const [innerD, setInnerD] = React.useState(defaultDay ?? days[0]?.label ?? "");
    const cur = day ?? innerD;
    const [done, setDone] = React.useState<string[]>([]);
    const active = days.find((d) => d.label === cur) ?? days[0];
    if (!active) return null;
    const keyOf = (e: AgendaItem) => cur + (e.id ?? e.time + e.title);
    const toggleDone = (k: string) => setDone((d) => (d.includes(k) ? d.filter((x) => x !== k) : [...d, k]));
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <header className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-foreground">{title}</h3>
          <button
            type="button"
            aria-label="Refresh agenda"
            onClick={() => setDone([])}
            className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M3 21v-5h5" /></svg>
          </button>
        </header>
        <div role="tablist" aria-label="Day" className="mt-1 flex gap-1">
          {days.map((d) => (
            <button
              key={d.label}
              type="button"
              role="tab"
              aria-selected={cur === d.label}
              onClick={() => {
                if (day === undefined) setInnerD(d.label);
                onDayChange?.(d.label);
              }}
              className={cn(
                "flex h-11 flex-1 items-center justify-center rounded-md text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                cur === d.label ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {d.label}
            </button>
          ))}
        </div>
        <ul className="mt-2 divide-y divide-border">
          {active.items.map((e) => {
            const k = keyOf(e);
            const isDone = done.includes(k);
            return (
              <li key={k} className={cn("flex items-center gap-2.5 py-2.5", isDone && "opacity-60")}>
                <time className="w-11 shrink-0 text-[10px] font-bold tabular-nums text-muted-foreground">{e.time}</time>
                <span className="min-w-0 flex-1">
                  <strong className={cn("block truncate text-xs font-semibold text-foreground", isDone && "line-through")}>{e.title}</strong>
                  {e.where && (
                    <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                      {e.where}
                    </span>
                  )}
                </span>
                <button
                  type="button"
                  aria-pressed={isDone}
                  onClick={() => toggleDone(k)}
                  className={cn(
                    "flex h-11 shrink-0 items-center rounded-full border px-3 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isDone ? "border-primary bg-primary/10 text-primary" : "border-border text-foreground hover:bg-muted"
                  )}
                >
                  {isDone ? undoLabel : doneLabel}
                </button>
              </li>
            );
          })}
        </ul>
        <p aria-live="polite" className="mt-1 text-[11px] text-muted-foreground">
          {done.length ? done.length + " item(s) marked done." : active.items.length + " items on " + cur + "."}
        </p>
      </div>
    );
  }
);
EventAgendaCard.displayName = "EventAgendaCard";

export { EventAgendaCard };
