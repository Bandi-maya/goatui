"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export interface DoctorCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  name?: string;
  specialty?: string;
  clinic?: string;
  rating?: number;
  reviewCount?: number;
  /** Preformatted, e.g. "Today, 16:30". */
  nextAvailable?: string;
  distance?: string;
  avatarUrl?: string;
  acceptingNewPatients?: boolean;
  bookLabel?: string;
  onBook?: () => void;
}

/** Doctor profile card with rating, next available slot and a book action. */
export const DoctorCard = React.forwardRef<HTMLDivElement, DoctorCardProps>(function DoctorCard(
  { className, name, specialty, clinic, rating, reviewCount, nextAvailable, distance, avatarUrl, acceptingNewPatients = true, bookLabel = "Book appointment", onBook, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <div className="flex items-start gap-3">
        {avatarUrl ? (
          <img alt="" src={avatarUrl} className="size-12 shrink-0 rounded-full bg-muted object-cover" />
        ) : (
          <InitialsAvatar name={name ?? "?"} size={48} />
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{specialty}{clinic && ` · ${clinic}`}</p>
          {rating != null && (
            <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
              <span className="font-semibold text-foreground">{rating.toFixed(1)}</span>
              {reviewCount != null && ` (${reviewCount} reviews)`}
            </p>
          )}
        </div>
        {!acceptingNewPatients && (
          <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">Full</span>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-3">
        <div className="text-xs text-muted-foreground">
          {nextAvailable && <p>Next: <span className="font-medium tabular-nums text-foreground">{nextAvailable}</span></p>}
          {distance && <p className="tabular-nums">{distance}</p>}
        </div>
        <button
          type="button"
          onClick={onBook}
          disabled={!acceptingNewPatients}
          className={cn("min-h-9 shrink-0 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50", FOCUS_RING)}
        >
          {bookLabel}
        </button>
      </div>
    </div>
  );
});
