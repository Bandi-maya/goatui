"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar, TickIcon, XSmallIcon } from "../lib/select-shared";

export type RsvpStatus = "going" | "maybe" | "declined" | "pending";

export interface RsvpPerson {
  name: string;
  status: RsvpStatus;
}

export interface RsvpAvatarStackProps extends React.HTMLAttributes<HTMLDivElement> {
  people?: RsvpPerson[];
  /** Avatars shown before the +N overflow. Default 6. */
  maxShown?: number;
}

const DEMO: RsvpPerson[] = [
  { name: "Bandi Maya", status: "going" },
  { name: "Priya Rao", status: "going" },
  { name: "Tom Aldis", status: "maybe" },
  { name: "Sana Iqbal", status: "declined" },
  { name: "Kurt Weiss", status: "pending" },
];

const BADGE: Record<RsvpStatus, React.ReactNode> = {
  going: <TickIcon size={7} />,
  maybe: <span className="text-[7px] font-bold leading-none">?</span>,
  declined: <XSmallIcon size={7} />,
  pending: <span className="size-1 rounded-full bg-current" />,
};

const BADGE_CLS: Record<RsvpStatus, string> = {
  going: "bg-success text-success-foreground",
  maybe: "bg-warning text-warning-foreground",
  declined: "bg-destructive text-destructive-foreground",
  pending: "bg-muted text-muted-foreground",
};

/** Attendee RSVP stack: overlapping avatars with per-person status badges. */
export const RsvpAvatarStack = React.forwardRef<HTMLDivElement, RsvpAvatarStackProps>(function RsvpAvatarStack(
  { className, people = DEMO, maxShown = 6, ...props }, ref
) {
  const shown = people.slice(0, maxShown);
  const overflow = people.length - shown.length;
  const counts = people.reduce<Record<RsvpStatus, number>>((acc, p) => ({ ...acc, [p.status]: acc[p.status] + 1 }), { going: 0, maybe: 0, declined: 0, pending: 0 });
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3", className)} {...props}>
      <ul className="flex list-none" aria-label="Attendee responses">
        {shown.map((p, i) => (
          <li key={p.name} className={cn("relative", i > 0 && "-ml-2")}>
            <span title={`${p.name}: ${p.status}`}>
              <InitialsAvatar name={p.name} size={26} className="grid place-items-center rounded-full bg-muted font-semibold text-foreground ring-2 ring-background" />
            </span>
            <span aria-hidden="true" className={cn("absolute -bottom-0.5 -right-0.5 flex size-3 items-center justify-center rounded-full ring-2 ring-background", BADGE_CLS[p.status])}>
              {BADGE[p.status]}
            </span>
          </li>
        ))}
        {overflow > 0 && (
          <li className="relative -ml-2 grid size-6.5 place-items-center rounded-full bg-muted text-[10px] font-medium tabular-nums text-muted-foreground ring-2 ring-background">
            +{overflow}
          </li>
        )}
      </ul>
      <span className="min-w-0 flex-1 text-xs tabular-nums text-muted-foreground">
        {counts.going} going · {counts.maybe} maybe · {counts.declined} declined
      </span>
    </div>
  );
});
