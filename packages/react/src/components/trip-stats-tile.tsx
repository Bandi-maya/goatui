"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TripStatsTileProps extends Base {
  /** Distance text, for example "2,340". */
  distance: string;
  unit?: string;
  countries: number;
  days?: number;
}

/** Trip stats: distance, countries and days. Numbers come from the app. */
export const TripStatsTile = React.forwardRef<HTMLDivElement, TripStatsTileProps>(({ distance, unit = "km", countries, days, className, label, ...props }, ref) => {
  const cell = (v: React.ReactNode, n: string) => <div className="min-w-0 flex-1"><p className="m-0 text-xl font-bold tabular-nums text-foreground">{v}</p><p className="m-0 text-xs text-muted-foreground">{n}</p></div>;
  return (
    <div ref={ref} role="group" aria-label={label ?? "Trip stats"} className={cn("box-border flex w-full max-w-md flex-wrap gap-x-4 gap-y-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
      {cell(<>{distance} <span className="text-xs font-medium">{unit}</span></>, "Traveled")}
      {cell(countries, countries === 1 ? "Country" : "Countries")}
      {days !== undefined && cell(days, days === 1 ? "Day" : "Days")}
    </div>
  );
});
TripStatsTile.displayName = "TripStatsTile";
