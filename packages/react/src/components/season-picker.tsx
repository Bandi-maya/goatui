"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconChevronDown } from "../lib/sections";

export interface Season {
  id: string;
  label: string;
  /** e.g. "8 episodes". */
  meta?: string;
}

export interface SeasonPickerProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  seasons: Season[];
  selected?: string;
  defaultSelected?: string;
  onSelectedChange?: (id: string) => void;
}

/** Season picker: styled select with per-season episode counts. */
const SeasonPicker = React.forwardRef<HTMLElement, SeasonPickerProps>(
  ({ className, "aria-label": ariaLabel, seasons, selected, defaultSelected, onSelectedChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultSelected ?? seasons[0]?.id);
    const current = selected ?? inner;
    const active = seasons.find((s) => s.id === current);
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-8 sm:px-6">
          <div className="relative inline-block w-full max-w-56">
            <select
              aria-label={ariaLabel}
              value={current}
              onChange={(e) => {
                if (selected === undefined) setInner(e.target.value);
                onSelectedChange?.(e.target.value);
              }}
              className="min-h-11 w-full appearance-none rounded-xl border border-border bg-card px-4 pr-10 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {seasons.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <IconChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          </div>
          {active?.meta && (
            <p aria-live="polite" className="mt-2 text-xs tabular-nums text-muted-foreground">
              {active.meta}
            </p>
          )}
        </div>
      </section>
    );
  }
);
SeasonPicker.displayName = "SeasonPicker";

export { SeasonPicker };
