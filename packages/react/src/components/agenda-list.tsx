"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EventCard } from "./event-card";

export interface AgendaItem {
  id: string;
  title: string;
  when?: string;
  location?: string;
  tone?: "primary" | "success" | "warning" | "destructive";
}

export interface AgendaDay {
  /** e.g. "Today" or "Tue 3 Jun". */
  label: string;
  items: AgendaItem[];
}

export interface AgendaListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  days?: AgendaDay[];
  onSelectItem?: (id: string) => void;
  emptyLabel?: string;
}

/** Agenda: date-grouped event list built from EventCard rows. */
export const AgendaList = React.forwardRef<HTMLDivElement, AgendaListProps>(function AgendaList(
  { className, days = [], onSelectItem, emptyLabel = "No events", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-xl space-y-5", className)} {...props}>
      {days.length === 0 && <p className="text-sm text-muted-foreground">{emptyLabel}</p>}
      {days.map((day) => (
        <section key={day.label}>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{day.label}</h3>
          <div className="space-y-2">
            {day.items.length === 0 && <p className="text-sm text-muted-foreground">{emptyLabel}</p>}
            {day.items.map((item) => (
              <EventCard key={item.id} title={item.title} when={item.when} location={item.location} tone={item.tone} onSelect={onSelectItem ? () => onSelectItem(item.id) : undefined} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
});
