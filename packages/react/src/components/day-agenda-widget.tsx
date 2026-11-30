"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AgendaEvent {
  id: string;
  title: string;
  /** Start and end as "HH:MM", 24 hour. */
  start: string;
  end: string;
  place?: string;
}

export interface DayAgendaWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
  events: readonly AgendaEvent[];
  /** Current time as "HH:MM". Past events dim, the running one is marked. Omit for no now marker. */
  now?: string;
  onEventSelect?: (id: string) => void;
}

const mins = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + (m || 0); };

/** Today as a list of events. The running event is marked, the next one says how long until it starts, and gaps between events show as free time. */
const DayAgendaWidget = React.forwardRef<HTMLDivElement, DayAgendaWidgetProps>(({ events, now, onEventSelect, className, ...props }, ref) => {
  const sorted = [...events].sort((a, b) => mins(a.start) - mins(b.start));
  const n = now ? mins(now) : null;
  const nextId = n == null ? null : sorted.find((e) => mins(e.start) > n)?.id;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <ul className="divide-y divide-border">
        {sorted.map((e, i) => {
          const s = mins(e.start), en = mins(e.end);
          const live = n != null && n >= s && n < en;
          const past = n != null && en <= n;
          const gap = i > 0 ? s - mins(sorted[i - 1].end) : 0;
          return (
            <li key={e.id}>
              {gap >= 30 && <p className="bg-muted/50 px-3 py-1 text-[11px] tabular-nums text-muted-foreground">{Math.floor(gap / 60) ? `${Math.floor(gap / 60)}h ` : ""}{gap % 60 ? `${gap % 60}m ` : ""}free</p>}
              <button type="button" onClick={() => onEventSelect?.(e.id)} aria-current={live ? "true" : undefined} className={cn("flex min-h-14 w-full items-center gap-3 px-3 py-2 text-left hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", past && "opacity-50")}>
                <span className="w-12 shrink-0 text-xs tabular-nums text-muted-foreground">{e.start}<br />{e.end}</span>
                <span aria-hidden className={cn("h-9 w-1 shrink-0 rounded-full", live ? "bg-primary" : "bg-border")} />
                <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-foreground">{e.title}</span>{e.place && <span className="block truncate text-xs text-muted-foreground">{e.place}</span>}</span>
                {live && <span className="rounded-sm bg-primary px-1.5 py-0.5 text-[11px] font-medium text-primary-foreground">Now</span>}
                {e.id === nextId && n != null && <span className="text-xs tabular-nums text-muted-foreground">in {s - n}m</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
DayAgendaWidget.displayName = "DayAgendaWidget";

export { DayAgendaWidget };
