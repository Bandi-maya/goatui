"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/jobs-utils";

export interface PropertyListingCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  price: string;
  address: string;
  beds: number;
  baths: number;
  area: string;
  badge?: string;
  /** Photo, for example an <img>. */
  image?: React.ReactNode;
  saved?: boolean;
  defaultSaved?: boolean;
  onSavedChange?: (saved: boolean) => void;
  onOpen?: () => void;
}

/** A listing card with price, specs and a save toggle. The whole card opens the listing. */
const PropertyListingCard = React.forwardRef<HTMLDivElement, PropertyListingCardProps>(({ price, address, beds, baths, area, badge, image, saved, defaultSaved = false, onSavedChange, onOpen, className, ...props }, ref) => {
  const [s, setS] = useControllable(saved, defaultSaved, onSavedChange);
  return (
    <div ref={ref} className={cn("relative w-full max-w-[340px] overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-md", className)} {...props}>
      <div className="relative h-40 bg-secondary">
        <div className="absolute inset-0">{image}</div>
        {badge ? <span className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground">{badge}</span> : null}
      </div>
      <div className="p-4">
        <strong className="block text-xl tabular-nums">{price}</strong>
        <p className="mt-1 text-xs text-muted-foreground tabular-nums">{beds} bd · {baths} ba · {area}</p>
        <button type="button" onClick={onOpen} className={cn("mt-1 block min-h-11 rounded text-left text-sm after:absolute after:inset-0", focusRing)}>{address}</button>
      </div>
      <button type="button" aria-pressed={s} aria-label={s ? `Remove ${address} from saved` : `Save ${address}`} onClick={() => setS(!s)} className={cn("absolute right-2 top-2 z-10 grid size-11 place-items-center rounded-full bg-card/90 text-lg", focusRing, s ? "text-destructive" : "text-muted-foreground")}>
        {s ? "♥" : "♡"}
      </button>
    </div>
  );
});
PropertyListingCard.displayName = "PropertyListingCard";

export { PropertyListingCard };
