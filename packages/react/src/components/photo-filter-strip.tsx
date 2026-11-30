"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface PhotoFilter {
  id: string;
  name: string;
  /** Preview swatch URL (filtered thumbnail). */
  swatchUrl?: string;
}

export interface PhotoFilterStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  filters?: PhotoFilter[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Photo filter strip: scrollable filter swatches with names. */
export const PhotoFilterStrip = React.forwardRef<HTMLDivElement, PhotoFilterStripProps>(function PhotoFilterStrip(
  { className, filters = [], value, defaultValue, onValueChange, ...props }, ref
) {
  const [active, setActive] = useControllable<string | undefined>(value, defaultValue, (v) => { if (v != null) onValueChange?.(v); });
  return (
    <div ref={ref} role="radiogroup" aria-label="Filters" className={cn("flex w-full gap-3 overflow-x-auto py-1", className)} {...props}>
      {filters.map((f) => {
        const selected = active === f.id;
        return (
          <button
            key={f.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => setActive(f.id)}
            className={cn("flex w-14 shrink-0 flex-col items-center gap-1 rounded-lg", FOCUS_RING)}
          >
            {f.swatchUrl ? (
              <img alt="" src={f.swatchUrl} className={cn("size-14 rounded-lg bg-muted object-cover transition-[box-shadow] duration-150 ease-out motion-reduce:transition-none", selected && "ring-2 ring-primary ring-offset-2 ring-offset-background")} />
            ) : (
              <span aria-hidden="true" className={cn("size-14 rounded-lg bg-muted", selected && "ring-2 ring-primary ring-offset-2 ring-offset-background")} />
            )}
            <span className={cn("w-full truncate text-center text-[10px]", selected ? "font-semibold text-primary" : "text-muted-foreground")}>{f.name}</span>
          </button>
        );
      })}
    </div>
  );
});
