"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ListingFact {
  label: string;
  value: string;
}

export interface ListingFactsGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  facts?: ListingFact[];
}

/** Listing facts grid: labelled real-estate facts (type, year, lot, parking, and so on). */
export const ListingFactsGrid = React.forwardRef<HTMLDivElement, ListingFactsGridProps>(function ListingFactsGrid(
  { className, title = "Listing facts", facts = [], ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-lg rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">{f.label}</dt>
            <dd className="mt-0.5 text-sm font-medium text-foreground break-words">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
});
