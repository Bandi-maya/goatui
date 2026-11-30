"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface TicketTier {
  id: string;
  name: string;
  price: string;
  perks?: string[];
  /** Remaining inventory; low counts show a warning pill. */
  remaining?: number;
}

export interface TicketTierSelectorProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  title?: string;
  tiers: TicketTier[];
  selected?: string;
  defaultSelected?: string;
  onSelectedChange?: (id: string) => void;
  /** Counts at or below this get the urgent pill. Default 10. */
  lowThreshold?: number;
}

/** Ticket tier radio cards with live remaining counts and a low-stock pill. */
const TicketTierSelector = React.forwardRef<HTMLElement, TicketTierSelectorProps>(
  ({ className, "aria-label": ariaLabel, title = "Tickets", tiers, selected, defaultSelected, onSelectedChange, lowThreshold = 10, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultSelected);
    const current = selected ?? inner;
    const pick = (id: string) => {
      if (selected === undefined) setInner(id);
      onSelectedChange?.(id);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
          {title && <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>}
          <div role="radiogroup" aria-label={ariaLabel} className={cn("space-y-2", title && "mt-5")}>
            {tiers.map((t) => {
              const active = t.id === current;
              const low = t.remaining !== undefined && t.remaining <= lowThreshold;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => pick(t.id)}
                  className={cn(
                    "flex min-h-11 w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active ? "border-primary bg-card" : "border-border bg-card hover:bg-muted/40"
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors motion-reduce:transition-none",
                      active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"
                    )}
                  >
                    {active && <IconCheck size={12} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-sm font-semibold text-foreground">{t.name}</span>
                      <span className="text-sm font-semibold tabular-nums text-foreground">{t.price}</span>
                      {t.remaining !== undefined && (
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                            low ? "bg-warning/15 text-warning" : "bg-muted text-muted-foreground"
                          )}
                        >
                          {t.remaining} left
                        </span>
                      )}
                    </span>
                    {t.perks && t.perks.length > 0 && (
                      <span className="mt-1 block text-xs text-muted-foreground">{t.perks.join(" · ")}</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
);
TicketTierSelector.displayName = "TicketTierSelector";

export { TicketTierSelector };
