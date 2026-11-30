"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface NewEvent {
  title: string;
  date: string;
  start: string;
  end: string;
  allDay: boolean;
  location: string;
  description: string;
}

export interface EventCreationSheetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSubmit"> {
  title?: string;
  defaultDate?: string;
  onCreate?: (event: NewEvent) => void;
  onCancel?: () => void;
  createLabel?: string;
}

const inputCls = cn(
  "mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground",
  FOCUS_RING
);

/** Event creation sheet panel: title, date, time range, all-day, location, description. */
export const EventCreationSheet = React.forwardRef<HTMLDivElement, EventCreationSheetProps>(function EventCreationSheet(
  { className, title = "New event", defaultDate, onCreate, onCancel, createLabel = "Create event", ...props }, ref
) {
  const [evt, setEvt] = React.useState<NewEvent>({
    title: "", date: defaultDate ?? "", start: "09:00", end: "10:00", allDay: false, location: "", description: "",
  });
  const set = (patch: Partial<NewEvent>) => setEvt((e) => ({ ...e, ...patch }));

  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm", className)} {...props}>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <form
        className="mt-4 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!evt.title.trim() || !evt.date) return;
          onCreate?.(evt);
        }}
      >
        <div>
          <label htmlFor="evt-title" className="block text-sm font-medium text-foreground">Title</label>
          <input id="evt-title" required placeholder="Event title" value={evt.title} onChange={(e) => set({ title: e.target.value })} className={inputCls} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="evt-date" className="block text-sm font-medium text-foreground">Date</label>
            <input id="evt-date" type="date" required value={evt.date} onChange={(e) => set({ date: e.target.value })} className={cn(inputCls, "tabular-nums")} />
          </div>
          <div className="flex items-end pb-1">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
              <input type="checkbox" checked={evt.allDay} onChange={(e) => set({ allDay: e.target.checked })} className={cn("size-4 accent-[var(--primary)]", FOCUS_RING)} />
              All day
            </label>
          </div>
        </div>
        {!evt.allDay && (
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="evt-start" className="block text-sm font-medium text-foreground">Start</label>
              <input id="evt-start" type="time" value={evt.start} onChange={(e) => set({ start: e.target.value })} className={cn(inputCls, "tabular-nums")} />
            </div>
            <div>
              <label htmlFor="evt-end" className="block text-sm font-medium text-foreground">End</label>
              <input id="evt-end" type="time" value={evt.end} onChange={(e) => set({ end: e.target.value })} className={cn(inputCls, "tabular-nums")} />
            </div>
          </div>
        )}
        <div>
          <label htmlFor="evt-location" className="block text-sm font-medium text-foreground">Location</label>
          <input id="evt-location" placeholder="Add a place or link" value={evt.location} onChange={(e) => set({ location: e.target.value })} className={inputCls} />
        </div>
        <div>
          <label htmlFor="evt-description" className="block text-sm font-medium text-foreground">Description</label>
          <textarea id="evt-description" rows={3} placeholder="Notes for attendees" value={evt.description} onChange={(e) => set({ description: e.target.value })} className={cn(inputCls, "resize-none")} />
        </div>
        <div className="flex justify-end gap-2 border-t border-border pt-4">
          {onCancel && (
            <button type="button" onClick={onCancel} className={cn("rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>Cancel</button>
          )}
          <button type="submit" className={cn("rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
            {createLabel}
          </button>
        </div>
      </form>
    </div>
  );
});
