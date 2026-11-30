"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SeasonLength {
  id: string;
  /** Label, for example 7 days. */
  label: string;
  price: number;
  /** Days of travel covered, for the price per day. */
  days: number;
}

export interface SeasonTicketRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Season lengths on offer. */
  lengths: SeasonLength[];
  /** Route text, for example Northgate to Harbour City. */
  route?: string;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected length id. */
  selected?: string;
  /** Initial selected length id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the length id when the choice changes. */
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

/** A season ticket row. The route and a radio group of lengths with the price and the price per day worked from the days given. Selected in words with a mark, arrow keys move the choice. Prices and days are props, nothing is bought. */
const SeasonTicketRow = React.forwardRef<HTMLDivElement, SeasonTicketRowProps>(({ lengths, route, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(lengths.map((l) => l.id), selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      {route && <p className="mb-1 text-sm font-semibold text-foreground">{route}</p>}
      <div role="radiogroup" aria-label="Season length" className="flex flex-col gap-2">
        {lengths.map((l, i) => {
          const on = l.id === cur;
          return (
            <button key={l.id} type="button" role="radio" aria-checked={on} data-id={l.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(l.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
              <span><span className="block text-sm font-semibold text-foreground">{l.label}, {money(l.price, currency)}</span><span className="block text-xs text-muted-foreground">{money(l.price / l.days, currency)} per day over {l.days} {l.days === 1 ? "day" : "days"}</span></span>
              {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
});
SeasonTicketRow.displayName = "SeasonTicketRow";

export { SeasonTicketRow };
