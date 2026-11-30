"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PlaceVisitedPinRowProps extends Base {
  place: string;
  /** Country or region. */
  region?: string;
  /** Date text passed in. */
  date?: string;
  onOpen?: () => void;
}

/** Visited place with a pin icon, region and date. */
export const PlaceVisitedPinRow = React.forwardRef<HTMLDivElement, PlaceVisitedPinRowProps>(({ place, region, date, onOpen, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden className="shrink-0 fill-none stroke-primary" strokeWidth="2" strokeLinecap="round"><path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10z" /><circle cx="12" cy="11" r="2" /></svg>
    <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{label ?? place}</p>{region && <p className="m-0 truncate text-xs text-muted-foreground">{region}</p>}</div>
    {date && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{date}</span>}
    {onOpen && <button type="button" onClick={onOpen} aria-label={`Open ${place}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open</button>}
  </div>
));
PlaceVisitedPinRow.displayName = "PlaceVisitedPinRow";
