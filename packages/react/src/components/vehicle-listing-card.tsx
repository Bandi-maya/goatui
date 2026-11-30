"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, useControllable } from "../lib/mkt-utils";

export interface VehicleListingCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  title: string;
  price: string;
  /** Spec chips such as "Automatic", "Petrol", "42,000 km". */
  specs: readonly string[];
  image?: React.ReactNode;
  badge?: string;
  saved?: boolean;
  defaultSaved?: boolean;
  onSavedChange?: (saved: boolean) => void;
  onOpen?: () => void;
}

/** A used vehicle listing with spec chips and a save toggle. */
const VehicleListingCard = React.forwardRef<HTMLDivElement, VehicleListingCardProps>(({ title, price, specs, image, badge, saved, defaultSaved = false, onSavedChange, onOpen, className, ...props }, ref) => {
  const [isSaved, setSaved] = useControllable(saved, defaultSaved, onSavedChange);
  return (
    <div ref={ref} className={cn(cardShell, "relative w-72 overflow-hidden p-0", className)} {...props}>
      <div aria-hidden="true" className="relative grid aspect-[16/10] place-items-center bg-secondary text-muted-foreground">{image}{badge ? <span className="absolute left-2 top-2 rounded-full bg-background/90 px-2 py-0.5 text-[11px] font-bold text-foreground">{badge}</span> : null}</div>
      <div className="p-3">
        <button type="button" onClick={onOpen} className={cn("block w-full rounded text-left text-sm font-semibold", focusRing)}>{title}</button>
        <span className="text-lg font-bold tabular-nums">{price}</span>
        <ul className="mt-2 flex flex-wrap gap-1">{specs.map((s) => <li key={s} className="rounded-full bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground">{s}</li>)}</ul>
      </div>
      <button type="button" aria-pressed={isSaved} aria-label={`${isSaved ? "Remove" : "Save"} ${title}${isSaved ? " from saved" : ""}`} onClick={() => setSaved(!isSaved)} className={cn("absolute right-0 top-0 grid size-11 place-items-center", focusRing)}><span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-background/90">{isSaved ? "♥" : "♡"}</span></button>
    </div>
  );
});
VehicleListingCard.displayName = "VehicleListingCard";

export { VehicleListingCard };
