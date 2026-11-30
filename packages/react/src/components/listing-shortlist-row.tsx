"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ListingShortlistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  address?: string;
  area?: string;
  rentPerMonth?: number;
  facts?: string;
  saved?: boolean;
  onToggleSave?: (saved: boolean) => void;
}

/** Listing shortlist row: one apartment with rent, facts and a shortlist toggle. */
export const ListingShortlistRow = React.forwardRef<HTMLDivElement, ListingShortlistRowProps>(function ListingShortlistRow(
  { className, address = "14B, Lakeview Residency", area = "Indiranagar", rentPerMonth = 38000, facts = "2 bed · 2 bath · 1,050 sq ft · 6th floor", saved = false, onToggleSave, ...props },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{address} <span className="font-normal text-muted-foreground">· {area}</span></p>
        <p className="break-words text-xs text-muted-foreground">{facts}</p>
      </div>
      <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{rentPerMonth.toLocaleString("en-IN")}<span className="text-xs font-normal text-muted-foreground">/mo</span></p>
      <button
        type="button"
        aria-pressed={saved}
        onClick={() => onToggleSave?.(!saved)}
        className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", saved ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground", FOCUS_RING)}
      >
        {saved ? "Shortlisted" : "Shortlist"}
      </button>
    </div>
  );
});
