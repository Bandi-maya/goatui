"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable, TickIcon } from "../lib/select-shared";

export interface TicketTierWorker {
  id: string;
  name: string;
  /** Preformatted, e.g. "₹1,499". */
  price: string;
  perks?: string[];
  /** Remaining tickets; omitted = plenty. */
  remaining?: number;
  soldOut?: boolean;
}

export interface TicketTierSelectorPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  tiers?: TicketTierWorker[];
  value?: string;
  defaultValue?: string;
  onSelect?: (tierId: string) => void;
}

/** Ticket tier selector: priced tiers with perks, scarcity hints and sold-out states. */
export const TicketTierSelectorWorker = React.forwardRef<HTMLDivElement, TicketTierSelectorPropsWorker>(function TicketTierSelectorWorker(
  { className, title = "Choose your tickets", tiers = [], value, defaultValue, onSelect, ...props }, ref
) {
  const [sel, setSel] = useControllable<string | undefined>(value, defaultValue, onSelect ? (v) => { if (v !== undefined) onSelect(v); } : undefined);

  return (
    <div ref={ref} className={cn("w-full max-w-lg", className)} {...props}>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      <div role="radiogroup" aria-label={title} className="grid gap-2 sm:grid-cols-2">
        {tiers.map((t) => {
          const on = sel === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={t.soldOut}
              onClick={() => setSel(t.id)}
              className={cn(
                "rounded-xl border p-4 text-left transition-colors",
                FOCUS_RING,
                t.soldOut ? "cursor-not-allowed border-border opacity-50" : on ? "border-primary/60 bg-primary/5" : "border-border bg-card hover:bg-muted/60"
              )}
            >
              <span className="flex items-start justify-between gap-2">
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-foreground">{t.name}</span>
                  <span className="block text-lg font-bold tabular-nums text-foreground">{t.price}</span>
                </span>
                <span aria-hidden className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border", on ? "border-primary bg-primary text-primary-foreground" : "border-input text-transparent")}>
                  <TickIcon />
                </span>
              </span>
              {t.soldOut ? (
                <span className="mt-2 inline-block rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">Sold out</span>
              ) : t.remaining != null && t.remaining <= 20 ? (
                <span className="mt-2 inline-block rounded-full bg-warning/10 px-2 py-0.5 text-[10px] font-semibold tabular-nums text-warning">Only {t.remaining} left</span>
              ) : null}
              {t.perks && t.perks.length > 0 && (
                <ul className="mt-2 space-y-0.5 text-xs text-muted-foreground">
                  {t.perks.map((p) => <li key={p} className="flex gap-1.5"><span aria-hidden className="text-success">·</span>{p}</li>)}
                </ul>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
});
