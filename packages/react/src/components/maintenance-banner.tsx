"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MaintenanceBannerProps {
  /** Start time as an ISO string. */
  start: string;
  /** End time as an ISO string. */
  end: string;
  message?: string;
  /** Overrides the current time, for tests and previews. */
  now?: Date;
  onDismiss?: () => void;
  className?: string;
}

/** Maintenance notice. Says "scheduled" before the window, "in progress" during it, and hides itself after it ends or when dismissed. */
function MaintenanceBanner({ start, end, message = "Some features may be unavailable.", now, onDismiss, className }: MaintenanceBannerProps) {
  const [hidden, setHidden] = React.useState(false);
  const t = (now ?? new Date()).getTime();
  const s = new Date(start), e = new Date(end);
  if (hidden || t > e.getTime()) return null;
  const active = t >= s.getTime();
  const fmt = (d: Date) => d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  return (
    <div role="status" className={cn("flex items-center gap-3 rounded-2xl border border-warning bg-card px-4 py-2 text-sm text-card-foreground", className)}>
      <p className="min-w-0 flex-1"><strong>{active ? "Maintenance in progress." : "Scheduled maintenance."}</strong> {active ? `Until ${fmt(e)}.` : `${fmt(s)} to ${fmt(e)}.`} {message}</p>
      <button type="button" aria-label="Dismiss maintenance notice" onClick={() => { setHidden(true); onDismiss?.(); }} className="min-h-11 min-w-11 rounded-lg hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">&times;</button>
    </div>
  );
}

export { MaintenanceBanner };
