"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TeamZone { id: string; team: string; zone: string; /** Teammates in today. */ inToday: number }

export interface TeamZoneChipsProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
  zones: readonly TeamZone[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  legend?: string;
}

/** Chips for team neighbourhoods. Each shows the team, its zone and how many teammates are in today. One can be picked, the picked chip is filled with a tick, and an empty team says Nobody in. */
const TeamZoneChips = React.forwardRef<HTMLFieldSetElement, TeamZoneChipsProps>(({ zones, value, defaultValue, onValueChange, legend = "Sit near", className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue), cur = value ?? inner, name = React.useId();
  return (
    <fieldset ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <legend className="px-1 text-sm font-semibold text-foreground">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {zones.map((z) => (
          <label key={z.id}>
            <input type="radio" name={name} checked={cur === z.id} onChange={() => { setInner(z.id); onValueChange?.(z.id); }} className="peer sr-only" />
            <span className="flex min-h-11 cursor-pointer flex-col justify-center rounded-md border-2 border-border px-2.5 text-left hover:border-foreground peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">
              <span className="flex items-center gap-1 text-sm font-semibold">{cur === z.id && <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{z.team}</span>
              <span className="text-xs opacity-80">{z.zone}, {z.inToday === 0 ? "Nobody in" : `${z.inToday} in today`}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
});
TeamZoneChips.displayName = "TeamZoneChips";

export { TeamZoneChips };
