"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const DEFAULT_OPTIONS = ["Going", "Maybe", "Can't go"] as const;

export interface EventRsvpCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title" | "defaultValue"> {
  title: string;
  /** Detail line, e.g. "Sun 14 Dec · 6:00 PM · Boat Club". */
  when: string;
  /** Big day number. */
  day: string;
  /** Month label. */
  month: string;
  /** Attendee initials shown as a stack. */
  attendees?: readonly string[];
  /** Base going count; picking the first option adds one. */
  goingCount?: number;
  options?: readonly string[];
  /** One hint per option, shown after picking. */
  hints?: readonly string[];
  idleHint?: string;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}

/** An event card with a date chip, attendee stack and an RSVP option group. */
const EventRsvpCard = React.forwardRef<HTMLDivElement, EventRsvpCardProps>(
  (
    {
      title,
      when,
      day,
      month,
      attendees = [],
      goingCount = 0,
      options = DEFAULT_OPTIONS,
      hints = [],
      idleHint = "Tap an option to RSVP.",
      value,
      defaultValue = null,
      onValueChange,
      className,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState<string | null>(defaultValue);
    const pick = value !== undefined ? value : inner;
    const choose = (opt: string) => {
      const next = pick === opt ? null : opt;
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const going = goingCount + (pick === options[0] ? 1 : 0);
    const pi = pick ? options.indexOf(pick) : -1;
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <div className="flex items-center gap-3">
          <div aria-hidden="true" className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg border border-border bg-muted">
            <b className="text-base font-black leading-none text-foreground">{day}</b>
            <span className="text-[9px] font-semibold uppercase text-muted-foreground">{month}</span>
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-foreground">{title}</h3>
            <p className="truncate text-xs text-muted-foreground">{when}</p>
          </div>
        </div>
        {attendees.length > 0 && (
          <div className="mt-3 flex items-center gap-2">
            <span aria-hidden="true" className="flex -space-x-1.5">
              {attendees.map((a) => (
                <i key={a} className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-card bg-primary/10 text-[8px] font-bold not-italic text-primary">
                  {a}
                </i>
              ))}
            </span>
            <span key={going} className="text-xs font-semibold tabular-nums text-foreground">{going} going</span>
          </div>
        )}
        <div role="group" aria-label="Your RSVP" className="mt-3 flex gap-1.5">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              aria-pressed={pick === opt}
              onClick={() => choose(opt)}
              className={cn(
                "flex h-11 flex-1 items-center justify-center rounded-full border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                pick === opt ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"
              )}
            >
              {opt}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-2 text-[11px] text-muted-foreground">
          {pi >= 0 && hints[pi] ? hints[pi] : idleHint}
        </p>
      </div>
    );
  }
);
EventRsvpCard.displayName = "EventRsvpCard";

export { EventRsvpCard };
