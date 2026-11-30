"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RerouteStatus = "none" | "proposed" | "confirmed";

export interface TourWeatherRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Day label, for example Day 3. */
  day: string;
  /** Forecast text from the operator, for example Rain from midday. */
  forecast: string;
  /** Route change status, set by the operator. */
  status: RerouteStatus;
  /** What changes, for example Ride via the valley road, 12 km shorter. */
  change?: string;
  /** Controlled acknowledged state. */
  acknowledged?: boolean;
  /** Initial acknowledged state when uncontrolled. */
  defaultAcknowledged?: boolean;
  /** Called when the change is acknowledged. */
  onAcknowledgedChange?: (acknowledged: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A weather and route change row. The day, the forecast text, and the route status in words (Route unchanged, Route change proposed, Route change confirmed) with a plain, dashed or warning frame. A proposed change shows what changes and a Got it button. Controlled or uncontrolled. Nothing is advised. */
const TourWeatherRow = React.forwardRef<HTMLDivElement, TourWeatherRowProps>(({ day, forecast, status, change, acknowledged, defaultAcknowledged = false, onAcknowledgedChange, className, ...props }, ref) => {
  const [ok, flip] = useSwitch(acknowledged, defaultAcknowledged, onAcknowledgedChange);
  const W: Record<RerouteStatus, string> = { none: "Route unchanged", proposed: "Route change proposed", confirmed: "Route change confirmed" };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", status === "proposed" ? "border-warning" : status === "confirmed" ? "border-primary" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{day}</p><p role="status" className="text-xs font-semibold text-foreground">{W[status]}</p></div>
      <p className="break-words text-xs text-muted-foreground">{forecast}</p>
      {status !== "none" && change && <p className="break-words text-xs text-foreground">{change}</p>}
      {status === "proposed" && <button type="button" aria-pressed={ok} onClick={flip} className="mt-2 min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">{ok ? "Seen, undo" : "Got it"}</button>}
    </div>
  );
});
TourWeatherRow.displayName = "TourWeatherRow";

export { TourWeatherRow };
