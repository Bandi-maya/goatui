"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TravelBuddy { id: string; name: string; src?: string }
export interface TravelBuddyChipsProps extends Base {
  buddies: TravelBuddy[];
  onRemove?: (id: string) => void;
}

/** Chips of the people on a trip with a small avatar or initials. */
export const TravelBuddyChips = React.forwardRef<HTMLUListElement, TravelBuddyChipsProps>(({ buddies, onRemove, className, label, ...props }, ref) => (
  <ul ref={ref} aria-label={label ?? "Travel buddies"} className={cn("m-0 flex w-full max-w-lg list-none flex-wrap gap-2 p-0", className)} {...(props as React.HTMLAttributes<HTMLUListElement>)}>
    {buddies.map((b) => (
      <li key={b.id} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-card pl-1 pr-3 text-xs font-semibold text-foreground">
        <span className="grid h-6 w-6 shrink-0 place-items-center overflow-hidden rounded-full bg-muted text-[10px] font-bold text-foreground">{b.src ? <img src={b.src} alt="" className="h-full w-full object-cover" /> : b.name.slice(0, 1).toUpperCase()}</span>
        {b.name}
        {onRemove && <button type="button" onClick={() => onRemove(b.id)} aria-label={`Remove ${b.name}`} className="-mr-1.5 grid h-6 w-6 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{"\u00d7"}</button>}
      </li>
    ))}
  </ul>
));
TravelBuddyChips.displayName = "TravelBuddyChips";
