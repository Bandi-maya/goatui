"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AppointmentCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  provider: string;
  specialty?: string;
  /** Display date/time, e.g. "Tue, Dec 2 · 10:30 AM". */
  when: string;
  mode?: "video" | "in-person";
  location?: string;
  /** Enables the join button (e.g. within the call window). */
  joinable?: boolean;
  joinLabel?: string;
  onJoin?: () => void;
}

const IconVideo = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="2" y="6" width="13" height="12" rx="2" />
    <path d="m15 10 6-3v10l-6-3" />
  </svg>
);
const IconPin = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

/** Appointment card: provider, time, mode and a join button that arms near call time. */
const AppointmentCard = React.forwardRef<HTMLElement, AppointmentCardProps>(
  ({ className, "aria-label": ariaLabel, provider, specialty, when, mode = "video", location, joinable = false, joinLabel = "Join visit", onJoin, ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-4 sm:p-5">
          <span
            aria-hidden
            className={cn(
              "inline-flex size-11 shrink-0 items-center justify-center rounded-xl",
              mode === "video" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
            )}
          >
            {mode === "video" ? <IconVideo size={20} /> : <IconPin size={20} />}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground">{provider}</p>
            {specialty && <p className="truncate text-xs text-muted-foreground">{specialty}</p>}
            <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{when}</p>
            {mode === "in-person" && location && <p className="truncate text-xs text-muted-foreground">{location}</p>}
          </div>
          <button
            type="button"
            disabled={!joinable}
            onClick={onJoin}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center rounded-xl px-4 text-sm font-medium transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              joinable ? "bg-primary text-primary-foreground hover:opacity-90" : "cursor-not-allowed bg-muted text-muted-foreground"
            )}
          >
            {mode === "video" && <IconVideo size={14} />}
            <span className={cn(mode === "video" && "ml-1.5")}>{joinable ? joinLabel : "Not yet"}</span>
          </button>
        </div>
      </div>
    </section>
  )
);
AppointmentCard.displayName = "AppointmentCard";

export { AppointmentCard };
