"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, ClockIcon } from "../lib/icons";

export interface GuestInvite {
  id: string;
  name: string;
  topic: string;
  status: "confirmed" | "pending" | "declined";
}

const DEFAULT_INVITES: GuestInvite[] = [
  { id: "g1", name: "Priya Sharma", topic: "Bootstrapping to 1Cr ARR", status: "confirmed" },
  { id: "g2", name: "Arjun Mehta", topic: "Hiring first 10 engineers", status: "pending" },
];

const STATUS_META = {
  confirmed: { label: "Confirmed", cls: "bg-success/10 text-success", Icon: CheckIcon },
  pending: { label: "Awaiting reply", cls: "bg-warning/10 text-warning", Icon: ClockIcon },
  declined: { label: "Declined", cls: "bg-destructive/10 text-destructive", Icon: ClockIcon },
} as const;

/** Podcaster-side guest invitation tracking. */
export interface GuestInviteCardProps extends React.HTMLAttributes<HTMLDivElement> {
  episode?: string;
  invites?: GuestInvite[];
}

export const GuestInviteCard = React.forwardRef<HTMLDivElement, GuestInviteCardProps>(
  function GuestInviteCard(
    { className, episode = "Ep 145", invites = DEFAULT_INVITES, ...props },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Guest invites</h4>
        <p className="mt-0.5 text-xs text-muted-foreground">For {episode}</p>
        <div className="mt-3 border-t border-dashed border-border" />
        <ul className="mt-3 space-y-2">
          {invites.map((g) => {
            const meta = STATUS_META[g.status];
            return (
              <li key={g.id} className="flex items-center justify-between gap-2 text-sm">
                <span className="min-w-0">
                  <span className="block truncate text-foreground">{g.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">{g.topic}</span>
                </span>
                <span className={cn("inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium", meta.cls)}>
                  <meta.Icon className="h-3 w-3" aria-hidden="true" />
                  {meta.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);

export default GuestInviteCard;
