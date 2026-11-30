"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, fmtMoney, useControllable } from "../lib/ride-utils";

export interface TripRatingTipCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "defaultValue" | "onSubmit"> {
  driverName: string;
  /** Tip amounts offered, in major units. A "No tip" choice is always added. */
  tips?: readonly number[];
  currency?: string;
  rating?: number;
  defaultRating?: number;
  onRatingChange?: (rating: number) => void;
  tip?: number;
  defaultTip?: number;
  onTipChange?: (tip: number) => void;
  onSubmit?: (result: { rating: number; tip: number }) => void;
}

/** Post-trip card: 1 to 5 stars as native radios, tip chips and a Submit that waits for a rating. */
const TripRatingTipCard = React.forwardRef<HTMLDivElement, TripRatingTipCardProps>(({ driverName, tips = [1, 2, 5], currency = "$", rating, defaultRating = 0, onRatingChange, tip, defaultTip = 0, onTipChange, onSubmit, className, ...props }, ref) => {
  const id = React.useId();
  const [r, setR] = useControllable(rating, defaultRating, onRatingChange);
  const [t, setT] = useControllable(tip, defaultTip, onTipChange);
  const chip = "inline-flex min-h-11 cursor-pointer items-center rounded-full border border-border px-4 text-sm font-medium peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("w-full max-w-[380px] rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-md", className)} {...props}>
      <p className="font-semibold">How was your trip with {driverName}?</p>
      <div role="radiogroup" aria-label="Rate your trip" className="mt-2 flex">
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className="relative">
            <input type="radio" name={`${id}-rate`} className="peer sr-only" checked={r === n} onChange={() => setR(n)} aria-label={`${n} ${n === 1 ? "star" : "stars"}`} />
            <span aria-hidden="true" className={cn("grid size-11 cursor-pointer place-items-center text-2xl peer-focus-visible:ring-2 peer-focus-visible:ring-ring", n <= r ? "text-warning" : "text-muted-foreground")}>{n <= r ? "★" : "☆"}</span>
          </label>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">{r ? `${r} of 5 stars` : "Tap a star to rate"}</p>
      <div role="radiogroup" aria-label="Tip" className="mt-3 flex flex-wrap gap-2">
        {[0, ...tips].map((v) => (
          <label key={v} className="relative">
            <input type="radio" name={`${id}-tip`} className="peer sr-only" checked={t === v} onChange={() => setT(v)} />
            <span className={chip}>{v === 0 ? "No tip" : fmtMoney(v, currency).replace(/\.00$/, "")}</span>
          </label>
        ))}
      </div>
      <button type="button" disabled={!r} onClick={() => onSubmit?.({ rating: r, tip: t })} className={cn("mt-4 min-h-11 w-full rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-50", focusRing)}>Submit</button>
    </div>
  );
});
TripRatingTipCard.displayName = "TripRatingTipCard";

export { TripRatingTipCard };
