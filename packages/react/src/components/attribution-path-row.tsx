"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronRightIcon } from "../lib/icons";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface AttributionPathRowProps extends Omit<LoaderBaseProps, "children"> {
  /** Touchpoints in order, first touch first. */
  path: string[];
  conversions: number;
  /** Revenue in whole currency units. */
  revenue?: number;
  currency?: string;
}

/** Customer journey row: touchpoints as a chain, with conversions and revenue. First and last touch are labeled. */
export const AttributionPathRow = React.forwardRef<HTMLDivElement, AttributionPathRowProps>(({ path, conversions, revenue, currency = "USD", className, label, ...props }, ref) => (
  <div ref={ref} role="listitem" aria-label={label ?? `Path: ${path.join(" then ")}`} className={cn("box-border grid w-full max-w-md gap-2 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <ol className="m-0 flex list-none flex-wrap items-center gap-1 p-0">
      {path.map((p, i) => (
        <li key={i} className="flex items-center gap-1">
          {i > 0 && <ChevronRightIcon aria-hidden="true" className="h-3 w-3 text-muted-foreground" />}
          <span className={cn("rounded-md px-2 py-0.5 text-xs font-medium", i === 0 || i === path.length - 1 ? "bg-primary/15 text-primary" : "bg-muted text-foreground")}>{p}{i === 0 && path.length > 1 && <span className="sr-only"> (first touch)</span>}{i === path.length - 1 && path.length > 1 && <span className="sr-only"> (last touch)</span>}</span>
        </li>
      ))}
    </ol>
    <p className="m-0 flex justify-between text-xs text-muted-foreground"><span className="tabular-nums">{conversions.toLocaleString("en-US")} conversions</span>{revenue !== undefined && <span className="font-semibold tabular-nums text-foreground">{new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(revenue)}</span>}</p>
  </div>
));
AttributionPathRow.displayName = "AttributionPathRow";
