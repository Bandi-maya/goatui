"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, TickIcon } from "../lib/select-shared";

export interface FareClass {
  id: string;
  name: string;
  /** Preformatted, e.g. "+₹3,400" or "Included". */
  priceNote: string;
  perks?: string[];
}

export interface FareClassSelectorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  fares?: FareClass[];
  value?: string;
  defaultValue?: string;
  onSelect?: (fareId: string) => void;
}

/** Fare class selector: cabin tiers as a radio list with price difference and perks. */
export const FareClassSelector = React.forwardRef<HTMLDivElement, FareClassSelectorProps>(function FareClassSelector(
  { className, title = "Fare class", fares = [], value, defaultValue, onSelect, ...props }, ref
) {
  const [sel, setSel] = useControllable<string | undefined>(value, defaultValue, onSelect ? (v) => { if (v !== undefined) onSelect(v); } : undefined);

  return (
    <div ref={ref} className={cn("w-full max-w-lg", className)} {...props}>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      <div role="radiogroup" aria-label={title} className="grid gap-2 sm:grid-cols-3">
        {fares.map((f) => {
          const on = sel === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setSel(f.id)}
              className={cn("rounded-xl border p-4 text-left transition-colors", FOCUS_RING, on ? "border-primary/60 bg-primary/5" : "border-border bg-card hover:bg-muted/60")}
            >
              <span className="flex items-start justify-between gap-2">
                <span className="text-sm font-semibold text-foreground">{f.name}</span>
                <span aria-hidden className={cn("grid size-4 shrink-0 place-items-center rounded-full border", on ? "border-primary bg-primary text-primary-foreground" : "border-input text-transparent")}>
                  <TickIcon size={10} />
                </span>
              </span>
              <span className="mt-0.5 block text-sm font-bold tabular-nums text-foreground">{f.priceNote}</span>
              {f.perks && f.perks.length > 0 && (
                <ul className="mt-1.5 space-y-0.5 text-xs text-muted-foreground">
                  {f.perks.map((p) => <li key={p}>{p}</li>)}
                </ul>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
});
