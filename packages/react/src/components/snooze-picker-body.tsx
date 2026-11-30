"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface SnoozePreset {
  id: string;
  label: string;
  /** Right-aligned detail such as "Tomorrow, 8:00 AM". */
  hint?: string;
}
export type SnoozeChoice = { type: "preset"; id: string } | { type: "custom"; date: string; time: string };
export interface SnoozePickerBodyProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  presets: SnoozePreset[];
  onSnooze: (choice: SnoozeChoice) => void;
  title?: string;
  /** Hide the custom date and time form. */
  noCustom?: boolean;
  /** Earliest date allowed in the custom form, YYYY-MM-DD. */
  minDate?: string;
}

/** Content for a snooze popover: preset times, then a custom date and time. It has no popover logic, so place it in any popover or sheet. */
const SnoozePickerBody = React.forwardRef<HTMLDivElement, SnoozePickerBodyProps>(
  ({ presets, onSnooze, title = "Snooze until", noCustom = false, minDate, className, ...props }, ref) => {
    const [date, setDate] = React.useState("");
    const [time, setTime] = React.useState("09:00");
    const field = "h-8 min-w-0 flex-1 rounded-md border border-border bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
    return (
      <div ref={ref} role="group" aria-label={title} className={cn("w-64 rounded-lg border border-border bg-card p-2 text-card-foreground shadow-md", className)} {...props}>
        <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</p>
        <ul>
          {presets.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => onSnooze({ type: "preset", id: p.id })} className="flex w-full items-center justify-between gap-3 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {p.label}{p.hint ? <span className="text-xs text-muted-foreground">{p.hint}</span> : null}
              </button>
            </li>
          ))}
        </ul>
        {noCustom ? null : (
          <form className="mt-1 grid gap-2 border-t border-border px-2 pt-2" onSubmit={(e) => { e.preventDefault(); if (date && time) onSnooze({ type: "custom", date, time }); }}>
            <p className="text-xs text-muted-foreground">Pick a date and time</p>
            <div className="flex gap-2">
              <input type="date" aria-label="Snooze date" min={minDate} value={date} onChange={(e) => setDate(e.target.value)} className={field} />
              <input type="time" aria-label="Snooze time" value={time} onChange={(e) => setTime(e.target.value)} className={cn(field, "max-w-24")} />
            </div>
            <button type="submit" disabled={!date || !time} className="h-8 rounded-md bg-primary text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">Save</button>
          </form>
        )}
      </div>
    );
  }
);
SnoozePickerBody.displayName = "SnoozePickerBody";
export { SnoozePickerBody };
