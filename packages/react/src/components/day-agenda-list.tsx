import * as React from "react";
import { cn } from "../lib/utils";
import { tone, type GoatTone } from "../lib/gallery-utils";
import { fmtDate, fmtMinutes } from "../lib/cal-utils";

export interface AgendaItem {
  id: string;
  title: string;
  /** Minutes from midnight. Leave out for all-day. */
  start?: number;
  end?: number;
  meta?: string;
  tone?: GoatTone;
}
export interface AgendaDay {
  date: string;
  items: AgendaItem[];
}
export interface DayAgendaListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  days: AgendaDay[];
  onItemClick?: (item: AgendaItem, date: string) => void;
  today?: string;
  emptyText?: string;
  locale?: string;
  use24h?: boolean;
}

/** Agenda: a heading per day, then rows with the time range, title and a tone bar. Days without items show an empty line. */
const DayAgendaList = React.forwardRef<HTMLDivElement, DayAgendaListProps>(
  ({ days, onItemClick, today, emptyText = "No events", locale = "en-US", use24h = false, className, ...props }, ref) => (
    <div ref={ref} className={cn("grid gap-4", className)} {...props}>
      {days.map((d) => (
        <section key={d.date} aria-label={fmtDate(d.date, { weekday: "long", month: "long", day: "numeric" }, locale)}>
          <h3 className="mb-1.5 flex items-baseline gap-2 text-sm font-semibold">
            {fmtDate(d.date, { weekday: "long", month: "short", day: "numeric" }, locale)}
            {d.date === today ? <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-medium text-primary-foreground">Today</span> : null}
          </h3>
          {d.items.length === 0 ? <p className="text-sm text-muted-foreground">{emptyText}</p> : (
            <ul className="grid gap-1">
              {[...d.items].sort((a, b) => (a.start ?? -1) - (b.start ?? -1)).map((it) => (
                <li key={it.id}>
                  <button type="button" onClick={() => onItemClick?.(it, d.date)} className="flex w-full items-stretch gap-3 rounded-md px-2 py-1.5 text-left hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <span aria-hidden className="w-1 shrink-0 rounded-full" style={{ background: tone(it.tone ?? "primary") }} />
                    <span className="w-28 shrink-0 text-xs text-muted-foreground">{it.start === undefined ? "All day" : `${fmtMinutes(it.start, use24h)}${it.end !== undefined ? ` - ${fmtMinutes(it.end, use24h)}` : ""}`}</span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{it.title}</span>{it.meta ? <span className="block truncate text-xs text-muted-foreground">{it.meta}</span> : null}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  )
);
DayAgendaList.displayName = "DayAgendaList";
export { DayAgendaList };
