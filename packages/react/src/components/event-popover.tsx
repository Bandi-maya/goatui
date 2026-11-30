"use client";

import * as React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { cn } from "../lib/utils";

export interface EventPopoverProps {
  title: string;
  /** For example "Today, 3:00 to 3:30 PM". */
  time: string;
  location?: string;
  /** Initials of attendees shown as a stack. */
  attendees?: readonly string[];
  /** Extra attendees not shown, for example 4. */
  extraCount?: number;
  rsvpOptions?: readonly string[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  defaultOpen?: boolean;
  className?: string;
}

/** Event chip that opens details with a working RSVP choice. */
function EventPopover({ title, time, location, attendees = [], extraCount = 0, rsvpOptions = ["Going", "Maybe", "No"], value, defaultValue = null, onValueChange, defaultOpen = false, className }: EventPopoverProps) {
  const [inner, setInner] = React.useState<string | null>(defaultValue);
  const rsvp = value === undefined ? inner : value;
  return (
    <Popover defaultOpen={defaultOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn("flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-left shadow-sm transition-[transform,background-color] hover:bg-muted active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)}
        >
          <span aria-hidden="true" className="h-7 w-1 rounded-full bg-primary" />
          <span>
            <span className="block text-sm font-semibold leading-4">{title}</span>
            <span className="block text-xs text-muted-foreground">{time}</span>
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <p className="text-sm font-bold">{title}</p>
        <p className="text-xs text-muted-foreground">{time}</p>
        {location && <p className="mt-2 text-xs text-muted-foreground">{location}</p>}
        {(attendees.length > 0 || extraCount > 0) && (
          <p className="mt-3 flex items-center gap-1.5">
            {attendees.map((a) => (
              <span key={a} className="flex size-6 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">{a}</span>
            ))}
            {extraCount > 0 && <span className="flex size-6 items-center justify-center rounded-full bg-muted text-[10px] font-bold text-muted-foreground">+{extraCount}</span>}
            <span className="ml-1 text-xs text-muted-foreground">{attendees.length + extraCount} attending</span>
          </p>
        )}
        <div role="group" aria-label="RSVP" className="mt-3 flex gap-1.5">
          {rsvpOptions.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={rsvp === r}
              onClick={() => {
                if (value === undefined) setInner(r);
                onValueChange?.(r);
              }}
              className={cn(
                "min-h-11 flex-1 rounded-md px-2 text-xs font-medium transition-[transform,background-color] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                rsvp === r ? "bg-primary text-primary-foreground" : "border border-border hover:bg-muted"
              )}
            >
              {r}
            </button>
          ))}
        </div>
        {rsvp && <p role="status" className="mt-2 text-center text-xs text-muted-foreground">RSVP saved: {rsvp}</p>}
      </PopoverContent>
    </Popover>
  );
}

export { EventPopover };
