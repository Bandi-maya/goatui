"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export interface VideoVisitCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onJoin"> {
  doctorName?: string;
  specialty?: string;
  /** Preformatted, e.g. "Today, 16:30". */
  when?: string;
  avatarUrl?: string;
  /** Minutes until the visit starts; join is enabled when <= joinWindowMinutes. */
  startsInMinutes?: number;
  joinWindowMinutes?: number;
  joinHref?: string;
  onJoin?: () => void;
  onReschedule?: () => void;
  joinLabel?: string;
}

/** Telehealth video visit card with a join button that activates near start time. */
export const VideoVisitCard = React.forwardRef<HTMLDivElement, VideoVisitCardProps>(function VideoVisitCard(
  { className, doctorName, specialty, when, avatarUrl, startsInMinutes, joinWindowMinutes = 10, joinHref, onJoin, onReschedule, joinLabel = "Join video visit", ...props }, ref
) {
  const canJoin = startsInMinutes == null || startsInMinutes <= joinWindowMinutes;
  const joinCls = cn("inline-flex min-h-10 flex-1 items-center justify-center rounded-lg text-sm font-semibold transition-colors", FOCUS_RING,
    canJoin ? "bg-primary text-primary-foreground hover:bg-primary/90" : "cursor-not-allowed bg-muted text-muted-foreground");
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <div className="flex items-center gap-3">
        {avatarUrl ? (
          <img alt="" src={avatarUrl} className="size-11 shrink-0 rounded-full bg-muted object-cover" />
        ) : (
          <InitialsAvatar name={doctorName ?? "?"} size={44} />
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{doctorName}</p>
          <p className="truncate text-xs text-muted-foreground">{specialty}{when && ` · ${when}`}</p>
        </div>
        {startsInMinutes != null && (
          <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums", canJoin ? "bg-success/10 text-success" : "bg-muted text-muted-foreground")}>
            {startsInMinutes <= 0 ? "Now" : `in ${startsInMinutes} min`}
          </span>
        )}
      </div>
      <div className="mt-4 flex gap-2">
        {joinHref && canJoin ? (
          <a href={joinHref} onClick={onJoin} className={joinCls}>{joinLabel}</a>
        ) : (
          <button type="button" disabled={!canJoin} onClick={onJoin} className={joinCls} aria-disabled={!canJoin}>{joinLabel}</button>
        )}
        {onReschedule && (
          <button type="button" onClick={onReschedule} className={cn("min-h-10 rounded-lg border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
            Reschedule
          </button>
        )}
      </div>
      {!canJoin && <p className="mt-2 text-xs text-muted-foreground">Join opens {joinWindowMinutes} minutes before the visit.</p>}
    </div>
  );
});
