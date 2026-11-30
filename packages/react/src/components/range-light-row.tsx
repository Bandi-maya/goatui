"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RangeLightWindow {
  id: string;
  /** Label, for example Evening. */
  label: string;
  /** Lights on, 24 hour time as HH:MM. */
  from: string;
  /** Lights off, 24 hour time as HH:MM. */
  to: string;
}

export interface RangeLightRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Windows when the lights are on. */
  windows: RangeLightWindow[];
  /** Whether the lights are on now, from the parent. */
  lightsOn: boolean;
  /** Next change as written, for example 22:00. */
  nextChange: string;
}

const mins = (t: string) => { const [h, m] = t.split(":").map(Number); return (h || 0) * 60 + (m || 0); };

/** A lighting hours row. Each lit window as a start and end time and a bar across the 24 hours with the lit part solid, and a state in words (Lights on until 22:00, Lights off, on from 17:30) with a mark. The parent keeps the clock and says whether the lights are on. */
const RangeLightRow = React.forwardRef<HTMLDivElement, RangeLightRowProps>(({ windows, lightsOn, nextChange, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", lightsOn ? "border-primary" : "border-border", className)} {...props}>
    <ul className="flex flex-col gap-2">
      {windows.map((w) => { const a = (mins(w.from) / 1440) * 100; const b = (mins(w.to) / 1440) * 100; return (
        <li key={w.id}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{w.label}</p><p className="text-xs text-foreground">{w.from} to {w.to}</p></div>
          <div aria-hidden className="relative mt-1 h-2 w-full overflow-hidden rounded-sm border border-foreground"><div className="absolute inset-y-0 bg-foreground" style={{ left: `${a}%`, width: `${Math.max(0, b - a)}%` }} /></div>
        </li>); })}
    </ul>
    <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground"><span aria-hidden className={cn("block h-3 w-3 rounded-full border-2 border-foreground", lightsOn ? "bg-foreground" : "bg-card")} />{lightsOn ? `Lights on until ${nextChange}` : `Lights off, on from ${nextChange}`}</p>
  </div>
));
RangeLightRow.displayName = "RangeLightRow";

export { RangeLightRow };
