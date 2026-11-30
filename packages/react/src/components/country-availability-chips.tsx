"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface AvailabilityCountry { id: string; name: string }
export interface CountryAvailabilityChipsProps extends Base {
  countries: AvailabilityCountry[];
  /** Ids of countries where the app is available. */
  value: string[];
  onValueChange: (value: string[]) => void;
}

/** Toggle chips for the countries where the app is available. Selected chips show a check and are pressed. */
export const CountryAvailabilityChips = React.forwardRef<HTMLDivElement, CountryAvailabilityChipsProps>(({ countries, value, onValueChange, className, label, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={label ?? "Available in"} className={cn("flex w-full max-w-lg flex-wrap gap-2", className)} {...props}>
    {countries.map((c) => { const on = value.includes(c.id); return (
      <button key={c.id} type="button" aria-pressed={on} onClick={() => onValueChange(on ? value.filter((x) => x !== c.id) : [...value, c.id])} className={cn("inline-flex h-8 appearance-none items-center rounded-full border px-3 text-xs font-semibold transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary/10 text-foreground" : "border-border bg-card text-muted-foreground hover:bg-muted")}>{on && <span aria-hidden className="mr-1">{"\u2713"}</span>}{c.name}</button>); })}
  </div>
));
CountryAvailabilityChips.displayName = "CountryAvailabilityChips";
