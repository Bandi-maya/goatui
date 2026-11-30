"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlaceAction { id: string; label: string; onPress?: () => void }

export interface PlaceDetailsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  category?: string;
  address: string;
  /** 0 to 5. */
  rating?: number;
  reviewCount?: number;
  /** Price level 1 to 4, shown as currency marks. */
  price?: 1 | 2 | 3 | 4;
  open?: boolean;
  actions?: PlaceAction[];
}

/** A place summary: name, category, rating with review count, price level, open state, address, and a row of pill actions. */
const PlaceDetailsCard = React.forwardRef<HTMLDivElement, PlaceDetailsCardProps>(({ name, category, address, rating, reviewCount, price, open, actions = [], className, ...props }, ref) => (
  <div ref={ref} className={cn("w-80 max-w-full rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
    <h3 className="m-0 text-base font-semibold">{name}</h3>
    <p className="m-0 mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
      {rating !== undefined && <span aria-label={"Rated " + rating + " out of 5"} className="font-medium tabular-nums text-foreground">{rating.toFixed(1)}<svg aria-hidden viewBox="0 0 20 20" className="ml-0.5 inline h-3.5 w-3.5 -translate-y-px fill-amber-500"><path d="m10 1.500 2.600 5.400 5.900.8-4.300 4.100 1 5.800L10 14.800 4.800 17.600l1-5.800L1.500 7.700l5.900-.8z" /></svg></span>}
      {reviewCount !== undefined && <span className="tabular-nums">({reviewCount.toLocaleString("en-US")})</span>}
      {price && <span aria-label={"Price level " + price + " of 4"}><span className="text-foreground">{"$".repeat(price)}</span><span className="opacity-40">{"$".repeat(4 - price)}</span></span>}
      {category && <span>{category}</span>}
    </p>
    {open !== undefined && <p className={cn("m-0 mt-2 text-sm font-medium", open ? "text-emerald-500" : "text-destructive")}>{open ? "Open now" : "Closed"}</p>}
    <p className="m-0 mt-1 text-sm text-muted-foreground">{address}</p>
    {actions.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{actions.map((a) => <button key={a.id} type="button" onClick={a.onPress} className="inline-flex h-11 items-center rounded-full border border-border px-4 text-sm font-medium text-foreground transition-[color,background-color,transform] duration-100 active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{a.label}</button>)}</div>}
  </div>
));
PlaceDetailsCard.displayName = "PlaceDetailsCard";

export { PlaceDetailsCard };
