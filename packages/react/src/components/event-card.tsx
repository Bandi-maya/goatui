"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export interface EventCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  /** Preformatted range, e.g. "10:00 - 11:00". */
  when?: string;
  location?: string;
  attendeeNames?: string[];
  tone?: "primary" | "success" | "warning" | "destructive";
  onSelect?: () => void;
  href?: string;
}

const BAR: Record<string, string> = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
};

/** Compact event card for calendar feeds and agendas. */
export const EventCard = React.forwardRef<HTMLDivElement, EventCardProps>(function EventCard(
  { className, title, when, location, attendeeNames = [], tone = "primary", onSelect, href, ...props }, ref
) {
  const body = (
    <>
      <span aria-hidden className={cn("w-1 shrink-0 self-stretch rounded-full", BAR[tone])} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-foreground">{title}</span>
        <span className="block text-xs text-muted-foreground">
          {when && <span className="tabular-nums">{when}</span>}
          {when && location && " · "}
          {location}
        </span>
      </span>
      {attendeeNames.length > 0 && (
        <span className="flex shrink-0 -space-x-2">
          {attendeeNames.slice(0, 3).map((n) => <InitialsAvatar key={n} name={n} size={24} />)}
          {attendeeNames.length > 3 && (
            <span className="grid size-6 place-items-center rounded-full bg-muted text-[10px] font-semibold tabular-nums text-muted-foreground">+{attendeeNames.length - 3}</span>
          )}
        </span>
      )}
    </>
  );
  const cls = cn("flex w-full items-center gap-3 rounded-lg border border-border bg-card p-3 text-left text-card-foreground transition-colors hover:bg-muted/60", FOCUS_RING, className);
  return href ? (
    <a ref={ref as never} href={href} onClick={onSelect} className={cls} {...(props as Record<string, unknown>)}>{body}</a>
  ) : (
    <button ref={ref as never} type="button" onClick={onSelect} className={cls} {...(props as Record<string, unknown>)}>{body}</button>
  );
});
