"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SeatTier {
  id: string;
  name: string;
  price: number;
  /** Seats left in the tier. Supplied by the parent. */
  left: number;
}

export interface SeatTierPriceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Seat tiers on offer. */
  tiers: SeatTier[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Seats left at or under which a tier says Only N left. Defaults to 5. */
  lowAt?: number;
  /** Controlled selected tier id. */
  selected?: string;
  /** Initial selected tier id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the tier id when the choice changes. */
  onSelectedChange?: (id: string) => void;
}

const useRadio = (ids: string[], selected: string | undefined, defaultSelected: string | undefined, on?: (id: string) => void) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); on?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const id = ids[(i + step + ids.length) % ids.length];
    pick(id);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${id}"]`) as HTMLElement | null)?.focus();
  };
  return { cur, pick, onKey };
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A seat row price tier row. A radio group of tiers with name and price, the seats left in words (12 seats left, Only 3 left, Sold out) and Selected with a mark. Sold out tiers are disabled. Arrow keys move the choice. */
const SeatTierPriceRow = React.forwardRef<HTMLDivElement, SeatTierPriceRowProps>(({ tiers, currency = "$", lowAt = 5, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(tiers.map((t) => t.id), selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Seat tier" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {tiers.map((t, i) => {
        const on = t.id === cur;
        const out = t.left <= 0;
        return (
          <button key={t.id} type="button" role="radio" aria-checked={on} disabled={out} data-id={t.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(t.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : t.left > 0 && t.left <= lowAt ? "border-warning" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{t.name}, {money(t.price, currency)}</span><span className="block text-xs text-muted-foreground">{out ? "Sold out" : t.left <= lowAt ? `Only ${t.left} left` : `${t.left} seats left`}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>
        );
      })}
    </div>
  );
});
SeatTierPriceRow.displayName = "SeatTierPriceRow";

export { SeatTierPriceRow };
