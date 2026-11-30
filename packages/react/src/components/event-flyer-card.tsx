"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface EventFlyerCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  /** Preformatted, e.g. "Fri 12 Dec". */
  date?: string;
  /** Preformatted, e.g. "19:00". */
  time?: string;
  venue?: string;
  imageUrl?: string;
  /** e.g. "From ₹999". */
  priceFrom?: string;
  category?: string;
  ctaLabel?: string;
  onSelect?: () => void;
  href?: string;
  soldOut?: boolean;
}

/** Promotional event flyer card with art, date, venue and a ticket CTA. A promo surface, unlike the compact EventCard row. */
export const EventFlyerCard = React.forwardRef<HTMLDivElement, EventFlyerCardProps>(function EventFlyerCard(
  { className, title, date, time, venue, imageUrl, priceFrom, category, ctaLabel = "Get tickets", onSelect, href, soldOut, ...props }, ref
) {
  const ctaCls = cn("inline-flex min-h-9 items-center rounded-lg px-4 text-sm font-semibold transition-colors", FOCUS_RING,
    soldOut ? "cursor-not-allowed bg-muted text-muted-foreground" : "bg-primary text-primary-foreground hover:bg-primary/90");
  return (
    <div ref={ref} className={cn("w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
      <div className="relative aspect-video w-full bg-muted">
        {imageUrl && <img alt="" src={imageUrl} className="absolute inset-0 size-full object-cover" />}
        {category && <span className="absolute start-3 top-3 rounded-full bg-background/90 px-2 py-0.5 text-xs font-semibold text-foreground backdrop-blur-sm">{category}</span>}
        {soldOut && <span className="absolute end-3 top-3 rounded-full bg-destructive px-2 py-0.5 text-xs font-semibold text-destructive-foreground">Sold out</span>}
      </div>
      <div className="p-4">
        <h3 className="text-base font-semibold text-foreground break-words">{title}</h3>
        <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{date}{date && time && ", "}{time}{(date || time) && venue && " · "}{venue}</p>
        <div className="mt-3 flex items-center justify-between gap-2">
          {priceFrom && <p className="text-sm font-semibold tabular-nums text-foreground">{priceFrom}</p>}
          {soldOut ? (
            <button type="button" disabled className={ctaCls}>{ctaLabel}</button>
          ) : href ? (
            <a href={href} onClick={onSelect} className={ctaCls}>{ctaLabel}</a>
          ) : (
            <button type="button" onClick={onSelect} className={ctaCls}>{ctaLabel}</button>
          )}
        </div>
      </div>
    </div>
  );
});
