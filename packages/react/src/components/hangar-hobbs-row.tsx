"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HangarHobbsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Aircraft as written, for example N123AB. */
  tail: string;
  /** Meter reading at start, in hours. */
  start: number;
  /** Meter reading at the end, in hours. Leave out while the flight is open. */
  end?: number;
  /** Hire rate for an hour. */
  rate?: number;
  /** Currency symbol. */
  currency?: string;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A Hobbs meter row. The registration and the start and end readings drawn as digit boxes with tenths set apart, then the hours flown and the hire charge in words (Flown 1.4 h, $203.00), or Flight not closed while no end reading is given. Readings and the rate are props, nothing is billed. */
const HangarHobbsRow = React.forwardRef<HTMLDivElement, HangarHobbsRowProps>(({ tail, start, end, rate, currency = "$", className, ...props }, ref) => {
  const flown = end === undefined ? undefined : Math.round((end - start) * 10) / 10;
  const digits = (n: number) => n.toFixed(1).padStart(6, "0").split("");
  const meter = (label: string, n: number) => (
    <div><p className="text-xs text-muted-foreground">{label}</p><p aria-label={`${label} ${n.toFixed(1)}`} className="mt-0.5 flex gap-0.5">{digits(n).map((d, i) => d === "." ? <span key={i} aria-hidden className="self-end text-sm font-semibold text-foreground">.</span> : <span key={i} aria-hidden className={cn("inline-flex h-7 w-5 items-center justify-center rounded-md border-2 text-sm font-semibold", i === 5 ? "border-foreground bg-foreground text-background" : "border-border text-foreground")}>{d}</span>)}</p></div>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{tail}</p>
      <div className="mt-2 flex flex-wrap gap-4">{meter("Start", start)}{end !== undefined ? meter("End", end) : <div><p className="text-xs text-muted-foreground">End</p><p className="mt-0.5 flex h-7 items-center rounded-md border-2 border-dashed border-border px-2 text-xs text-foreground">Not read</p></div>}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{flown === undefined ? "Flight not closed" : `Flown ${flown.toFixed(1)} h${rate !== undefined ? `, ${money(flown * rate, currency)}` : ""}`}</p>
    </div>
  );
});
HangarHobbsRow.displayName = "HangarHobbsRow";

export { HangarHobbsRow };
