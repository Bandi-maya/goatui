"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export interface CourierCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  name?: string;
  /** e.g. "Bike · KA 05 MN 1234". */
  vehicle?: string;
  rating?: number;
  deliveries?: number;
  phone?: string;
  avatarUrl?: string;
  onMessage?: () => void;
}

/** Courier card: who's carrying the delivery, with rating, vehicle and contact actions. */
export const CourierCard = React.forwardRef<HTMLDivElement, CourierCardProps>(function CourierCard(
  { className, name, vehicle, rating, deliveries, phone, avatarUrl, onMessage, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      {avatarUrl ? (
        <img alt="" src={avatarUrl} className="size-12 shrink-0 rounded-full bg-muted object-cover" />
      ) : (
        <InitialsAvatar name={name ?? "?"} size={48} />
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{name}</p>
        {vehicle && <p className="truncate text-xs text-muted-foreground">{vehicle}</p>}
        {rating != null && (
          <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
            <span className="font-semibold text-foreground">{rating.toFixed(1)}</span>
            {deliveries != null && ` · ${deliveries} deliveries`}
          </p>
        )}
      </div>
      <div className="flex shrink-0 gap-2">
        {phone && (
          <a href={`tel:${phone}`} aria-label={`Call ${name}`} className={cn("grid size-9 place-items-center rounded-lg border border-border text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </a>
        )}
        {onMessage && (
          <button type="button" onClick={onMessage} className={cn("min-h-9 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
            Message
          </button>
        )}
      </div>
    </div>
  );
});
