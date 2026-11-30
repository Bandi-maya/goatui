"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SeatSection { id: string; name: string; price: number; /** Any CSS color, shown as a swatch next to the name. */ color: string; available?: number }
export interface SeatPriceLegendProps {
  sections: readonly SeatSection[];
  activeId?: string;
  onActiveChange?: (id: string | undefined) => void;
  currency?: string;
  locale?: string;
  className?: string;
}

/** Price key for a seating map. Swatch plus name plus price, so color is never alone; pressing a row highlights that section. */
function SeatPriceLegend({ sections, activeId, onActiveChange, currency = "USD", locale = "en-US", className }: SeatPriceLegendProps) {
  const [inner, setInner] = React.useState<string | undefined>(activeId);
  React.useEffect(() => setInner(activeId), [activeId]);
  const f = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
  return (
    <ul aria-label="Seat sections and prices" className={cn("w-full max-w-xs space-y-1 rounded-2xl border border-border bg-card p-2 text-card-foreground", className)}>
      {sections.map((s) => {
        const on = inner === s.id; const sold = s.available === 0;
        return (
          <li key={s.id}>
            <button type="button" aria-pressed={on} onClick={() => { const n = on ? undefined : s.id; setInner(n); onActiveChange?.(n); }} className={cn("flex min-h-11 w-full items-center gap-3 rounded-xl border px-3 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary" : "border-transparent")}>
              <span aria-hidden className="h-4 w-4 shrink-0 rounded-sm border border-border" style={{ background: s.color }} />
              <span className="flex-1 text-foreground">{s.name}{sold && <span className="ml-2 text-xs text-muted-foreground">Sold out</span>}</span>
              <span className="tabular-nums text-foreground">{f(s.price)}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export { SeatPriceLegend };
