"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FareType {
  id: string;
  name: string;
  price: number;
  /** Terms text from the operator, for example Change for a fee. */
  terms: string;
}

export interface FareTypeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fare types on offer, for example flexible and advance. */
  fares: FareType[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected fare id. */
  selected?: string;
  /** Initial selected fare id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the fare id when the choice changes. */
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

/** A fare type row for flexible against advance. A radio group of fares with name, price and the operator's terms text, Selected in words with a mark, and the difference to the cheapest fare in words. Arrow keys move the choice. Prices and terms are props. */
const FareTypeRow = React.forwardRef<HTMLDivElement, FareTypeRowProps>(({ fares, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(fares.map((f) => f.id), selected, defaultSelected, onSelectedChange);
  const min = Math.min(...fares.map((f) => f.price));
  return (
    <div ref={ref} role="radiogroup" aria-label="Fare type" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {fares.map((f, i) => {
        const on = f.id === cur;
        const diff = f.price - min;
        return (
          <button key={f.id} type="button" role="radio" aria-checked={on} data-id={f.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(f.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{f.name}, {money(f.price, currency)}</span><span className="block text-xs text-muted-foreground">{f.terms}</span><span className="block text-xs font-semibold text-foreground">{diff === 0 ? "Lowest fare" : `${money(diff, currency)} more than the lowest`}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>
        );
      })}
    </div>
  );
});
FareTypeRow.displayName = "FareTypeRow";

export { FareTypeRow };
