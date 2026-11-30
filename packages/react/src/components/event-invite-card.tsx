"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { AvatarGroup } from "./avatar-group";
import { ToggleGroup } from "./toggle-group";

export type RsvpStatus = "going" | "maybe" | "declined";

export interface EventInviteCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "defaultValue"> {
  title: string;
  /** Start time. */
  startsAt: Date | string;
  location?: string;
  host?: string;
  description?: React.ReactNode;
  attendees?: readonly { name: string; src?: string }[];
  /** Total going, when more than the attendees shown. */
  goingCount?: number;
  rsvp?: RsvpStatus | null;
  defaultRsvp?: RsvpStatus | null;
  onRsvpChange?: (status: RsvpStatus | null) => void;
  locale?: string;
  /** Timezone for the date text. Defaults to the viewer's. */
  timeZone?: string;
}

/** Event invitation with a date badge, details, attendee faces and an RSVP choice. */
const EventInviteCard = React.forwardRef<HTMLElement, EventInviteCardProps>(
  ({ title, startsAt, location, host, description, attendees = [], goingCount, rsvp, defaultRsvp = null, onRsvpChange, locale, timeZone, className, ...props }, ref) => {
    const d = new Date(startsAt);
    const month = d.toLocaleDateString(locale, { month: "short", timeZone });
    const day = d.toLocaleDateString(locale, { day: "numeric", timeZone });
    const when = d.toLocaleString(locale, { weekday: "long", hour: "numeric", minute: "2-digit", timeZone });
    return (
      <article ref={ref} className={cn("rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
        <div className="flex gap-3">
          <div aria-hidden className="flex size-14 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10 text-primary">
            <span className="text-[11px] font-semibold uppercase">{month}</span>
            <span className="text-xl font-semibold leading-none tabular-nums">{day}</span>
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold">{title}</h3>
            <p className="text-xs text-muted-foreground"><time dateTime={d.toISOString()}>{when}</time></p>
            {location && <p className="text-xs text-muted-foreground">{location}</p>}
            {host && <p className="text-xs text-muted-foreground">Hosted by {host}</p>}
          </div>
        </div>
        {description && <p className="mt-3 text-xs text-muted-foreground">{description}</p>}
        {(attendees.length > 0 || goingCount !== undefined) && (
          <div className="mt-3 flex items-center gap-2">
            <AvatarGroup people={attendees} max={4} />
            {goingCount !== undefined && <span className="text-xs text-muted-foreground">{goingCount} going</span>}
          </div>
        )}
        <ToggleGroup
          className="mt-4"
          size="sm"
          aria-label="RSVP"
          value={rsvp}
          defaultValue={defaultRsvp}
          onValueChange={(v) => onRsvpChange?.(v as RsvpStatus | null)}
          options={[{ value: "going", label: "Going" }, { value: "maybe", label: "Maybe" }, { value: "declined", label: "Can't go" }]}
        />
      </article>
    );
  }
);
EventInviteCard.displayName = "EventInviteCard";

export { EventInviteCard };
