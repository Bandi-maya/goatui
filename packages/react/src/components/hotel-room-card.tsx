"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface HotelRoomCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  name?: string;
  bed?: string;
  /** Preformatted, e.g. "32 m²". */
  size?: string;
  maxGuests?: number;
  perks?: string[];
  /** Preformatted, e.g. "₹4,200". */
  pricePerNight?: string;
  /** Preformatted stay total. */
  totalPrice?: string;
  /** Preformatted, e.g. "Free cancellation until 10 Dec". */
  cancellation?: string;
  roomsLeft?: number;
  imageUrl?: string;
  onSelect?: () => void;
  selectLabel?: string;
}

/** Hotel room card: room type with bed, size, perks, cancellation policy and nightly price. */
export const HotelRoomCard = React.forwardRef<HTMLDivElement, HotelRoomCardProps>(function HotelRoomCard(
  { className, name, bed, size, maxGuests, perks = [], pricePerNight, totalPrice, cancellation, roomsLeft, imageUrl, onSelect, selectLabel = "Select room", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full max-w-lg gap-4 rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="hidden w-28 shrink-0 overflow-hidden rounded-lg bg-muted sm:block">
        {imageUrl && <img alt="" src={imageUrl} className="size-full object-cover" />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground break-words">{name}</p>
        <p className="text-xs text-muted-foreground">{bed}{bed && size && " · "}{size}{maxGuests != null && ` · Sleeps ${maxGuests}`}</p>
        {perks.length > 0 && (
          <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
            {perks.map((p) => <li key={p}>{p}</li>)}
          </ul>
        )}
        {cancellation && <p className="mt-1 text-xs font-medium text-success">{cancellation}</p>}
        {roomsLeft != null && roomsLeft <= 5 && <p className="text-xs font-medium tabular-nums text-destructive">Only {roomsLeft} left at this price</p>}
      </div>
      <div className="flex shrink-0 flex-col items-end justify-between">
        <div className="text-right">
          <p className="text-base font-bold tabular-nums text-foreground">{pricePerNight}</p>
          <p className="text-[10px] text-muted-foreground">per night</p>
          {totalPrice && <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">{totalPrice} total</p>}
        </div>
        {onSelect && (
          <button type="button" onClick={onSelect} className={cn("min-h-9 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
            {selectLabel}
          </button>
        )}
      </div>
    </div>
  );
});
