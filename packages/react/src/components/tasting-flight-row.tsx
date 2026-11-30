"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface FlightSample { id: string; name: string; value: number }
export interface TastingFlightRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Attribute compared, for example "Acidity". */
  attribute: string;
  samples: FlightSample[];
  /** Top of the scale. Default 5. */
  max?: number;
}

/** One attribute across the samples in a flight. The top score is marked in text. */
export const TastingFlightRow = React.forwardRef<HTMLDivElement, TastingFlightRowProps>(({ attribute, samples, max = 5, className, label, ...props }, ref) => {
  const top = Math.max(...samples.map((s) => s.value));
  const leaders = samples.filter((s) => s.value === top).length;
  return (
    <div ref={ref} role="group" aria-label={label ?? attribute} className={cn("box-border grid w-full max-w-md gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <span className="text-sm font-semibold text-foreground">{attribute}</span>
      <ul className="m-0 grid list-none gap-1.5 p-0">
        {samples.map((s) => {
          const lead = s.value === top && leaders === 1;
          return <li key={s.id} className="grid grid-cols-[minmax(0,5rem)_minmax(2rem,1fr)_auto] items-center gap-2 text-xs"><span className="truncate text-foreground">{s.name}</span><span role="meter" aria-label={`${s.name} ${attribute}`} aria-valuemin={0} aria-valuemax={max} aria-valuenow={s.value} className="h-2 overflow-hidden rounded-full bg-muted"><span className={cn("block h-full rounded-full", lead ? "bg-primary" : "bg-muted-foreground")} style={{ width: `${max > 0 ? Math.min(100, (s.value / max) * 100) : 0}%` }} /></span><span className="tabular-nums text-muted-foreground"><strong className="text-foreground">{s.value}</strong>/{max}{lead && " · Highest"}</span></li>;
        })}
      </ul>
    </div>
  );
});
TastingFlightRow.displayName = "TastingFlightRow";
