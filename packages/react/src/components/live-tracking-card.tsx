"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PinIcon } from "../lib/geo";

export type TrackingStatus = "preparing" | "en-route" | "arriving" | "arrived" | "delayed" | "offline";

export interface LiveTrackingCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  status: TrackingStatus;
  /** Preformatted, such as "6:40 PM" or "12 min". */
  eta?: string;
  /** 0 to 100. */
  progress?: number;
  /** Who or what is moving, such as "Sam, courier". */
  subject?: string;
  lastUpdated?: Date;
  /** After this many seconds without an update the card says the signal is old. Default 120. */
  staleAfterSeconds?: number;
  /** Clock for the stale check. Default new Date(). */
  now?: Date;
  /** Slot for actions such as Call or Share. */
  actions?: React.ReactNode;
}

const text: Record<TrackingStatus, string> = { preparing: "Preparing", "en-route": "On the way", arriving: "Arriving now", arrived: "Arrived", delayed: "Delayed", offline: "Signal lost" };

/** Status card for a moving delivery or ride: status, ETA, progress and last update. The status line is a polite live region. If the last update is older than staleAfterSeconds, the card says so instead of showing an old ETA as fact. */
export function LiveTrackingCard({ title, status, eta, progress, subject, lastUpdated, staleAfterSeconds = 120, now, actions, className, ...props }: LiveTrackingCardProps) {
  const clock = now ?? new Date();
  const ageSec = lastUpdated ? Math.max(0, Math.round((clock.getTime() - lastUpdated.getTime()) / 1000)) : undefined;
  const stale = status !== "arrived" && ageSec !== undefined && ageSec > staleAfterSeconds;
  const pct = progress === undefined ? undefined : Math.min(100, Math.max(0, progress));
  const active = status === "en-route" || status === "arriving";
  return (
    <div className={cn("space-y-3 rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-medium">{title}</p>
          {subject && <p className="text-sm text-muted-foreground">{subject}</p>}
        </div>
        {eta && !stale && status !== "arrived" && status !== "offline" && <div className="text-right"><p className="text-xs text-muted-foreground">ETA</p><p className="font-semibold tabular-nums">{eta}</p></div>}
      </div>
      <p role="status" className="flex items-center gap-2 text-sm font-medium">
        <span aria-hidden className={cn("relative flex size-2.5 rounded-full", status === "delayed" || status === "offline" ? "bg-destructive" : status === "arrived" ? "bg-emerald-600" : "bg-primary")}>
          {active && !stale && <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />}
        </span>
        <PinIcon aria-hidden className="text-muted-foreground" />
        {text[status]}
      </p>
      {pct !== undefined && (
        <div role="progressbar" aria-label={`${title} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} className="h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${pct}%` }} />
        </div>
      )}
      {stale && <p className="text-sm text-destructive">Last update {ageSec! >= 3600 ? `${Math.floor(ageSec! / 3600)} hr` : `${Math.round(ageSec! / 60)} min`} ago. The ETA may be out of date.</p>}
      {!stale && ageSec !== undefined && <p className="text-xs text-muted-foreground">Updated {ageSec < 10 ? "just now" : ageSec < 60 ? `${ageSec} sec ago` : `${Math.round(ageSec / 60)} min ago`}</p>}
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
