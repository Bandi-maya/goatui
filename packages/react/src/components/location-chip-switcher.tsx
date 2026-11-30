"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/wx-utils";

export interface LocationChipSwitcherProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "defaultValue"> {
  locations: readonly string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (location: string) => void;
}

/** Saved locations as native radio chips. One is active at a time. */
const LocationChipSwitcher = React.forwardRef<HTMLDivElement, LocationChipSwitcherProps>(({ locations, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const name = React.useId();
  const [cur, setCur] = useControllable<string>(value, defaultValue ?? locations[0] ?? "", onValueChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Location" className={cn("flex flex-wrap gap-2", className)} {...props}>
      {locations.map((l) => (
        <label key={l} className="relative">
          <input type="radio" name={name} value={l} checked={cur === l} onChange={() => setCur(l)} className="peer sr-only" />
          <span className={cn("inline-flex min-h-11 cursor-pointer items-center rounded-full border border-border bg-card px-4 text-sm font-medium text-card-foreground peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background")}>{l}</span>
        </label>
      ))}
    </div>
  );
});
LocationChipSwitcher.displayName = "LocationChipSwitcher";

export { LocationChipSwitcher };
