"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FinishedMeasurement { name: string; value: number }
export interface FinishedMeasurementsTileProps extends Base {
  items: FinishedMeasurement[];
  /** Unit text, default "cm". */
  unit?: string;
  /** Size the numbers are for, for example "M". */
  size?: string;
}

/** Finished measurements for the chosen size, as a definition list. */
export const FinishedMeasurementsTile = React.forwardRef<HTMLDivElement, FinishedMeasurementsTileProps>(({ items, unit = "cm", size, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border w-full max-w-xs rounded-xl border border-border bg-card p-3", className)} {...props}>
    <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Finished measurements"}{size ? ` \u00b7 size ${size}` : ""}</p>
    <dl className="m-0 mt-2 grid grid-cols-[1fr_auto] gap-x-3 gap-y-1">
      {items.map((m) => (<React.Fragment key={m.name}><dt className="text-sm text-muted-foreground">{m.name}</dt><dd className="m-0 text-sm font-semibold tabular-nums text-foreground">{m.value} {unit}</dd></React.Fragment>))}
    </dl>
  </div>
));
FinishedMeasurementsTile.displayName = "FinishedMeasurementsTile";
