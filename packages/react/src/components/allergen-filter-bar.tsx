"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, XSmallIcon } from "../lib/select-shared";

export interface AllergenFilterBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** All allergens that can be excluded, e.g. ["Nuts", "Dairy", "Gluten"]. */
  allergens?: string[];
  excluded?: string[];
  defaultExcluded?: string[];
  onExcludedChange?: (excluded: string[]) => void;
}

/** Allergen filter bar: toggle chips excluding allergens from the menu. */
export const AllergenFilterBar = React.forwardRef<HTMLDivElement, AllergenFilterBarProps>(function AllergenFilterBar(
  { className, allergens = [], excluded, defaultExcluded, onExcludedChange, ...props }, ref
) {
  const [current, setCurrent] = useControllable<string[]>(excluded, defaultExcluded ?? [], onExcludedChange);
  const list = current ?? [];
  const toggle = (a: string) => setCurrent(list.includes(a) ? list.filter((x) => x !== a) : [...list, a]);
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <p className="text-xs font-medium text-muted-foreground">Exclude allergens</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {allergens.map((a) => {
          const on = list.includes(a);
          return (
            <button
              key={a}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(a)}
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none",
                on ? "border-destructive bg-destructive/10 text-destructive" : "border-border text-muted-foreground",
                FOCUS_RING
              )}
            >
              {on && <XSmallIcon size={10} />}
              {a}
            </button>
          );
        })}
      </div>
    </div>
  );
});
