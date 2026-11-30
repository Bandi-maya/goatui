"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnClay {
  id: string;
  /** Clay body as written, for example Stoneware. */
  name: string;
  /** Bag weight in grams. */
  grams: number;
  /** Price of the bag. */
  price: number;
  /** Note as written, for example Fires to cone 6. */
  note?: string;
}

export interface KilnClayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Clay bags on offer. */
  clays: KilnClay[];
  /** Currency symbol. */
  currency?: string;
  /** Controlled selected id. */
  selected?: string;
  /** Initial selected id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the id when the choice changes. */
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
const weight = (g: number) => (g >= 1000 ? `${g % 1000 === 0 ? g / 1000 : (g / 1000).toFixed(1)} kg` : `${g} g`);

/** A clay weight row. A radio group of clay bags, each with one cell for every 500 g and the weight and price in words (2.5 kg, $9.00). Selected in words with a mark, arrow keys move the choice. Bags, weights and prices are props, nothing is bought. */
const KilnClayRow = React.forwardRef<HTMLDivElement, KilnClayRowProps>(({ clays, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(clays.map((c) => c.id), selected, defaultSelected, onSelectedChange);
  const ch = clays.find((c) => c.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Clay" className="flex flex-col gap-2">
        {clays.map((c, oi) => { const on = c.id === cur; return (
          <button key={c.id} type="button" role="radio" aria-checked={on} aria-disabled={!true} disabled={!true} data-id={c.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(c.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !true && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{c.name}</span><span aria-hidden className="mt-1 flex gap-0.5">{Array.from({ length: Math.min(12, Math.max(1, Math.round(c.grams / 500))) }, (_, k) => <span key={k} className="block h-2 w-3 rounded-md bg-foreground" />)}</span>{c.note && <span className="block text-xs text-muted-foreground">{c.note}</span>}</span>
            <span className="text-right text-sm text-foreground"><span className="block font-semibold">{weight(c.grams)}</span><span className="block">{money(c.price, currency)}</span>{on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, ${weight(ch.grams)}, ${money(ch.price, currency)}` : "Pick a clay"}</p>
    </div>
  );
});
KilnClayRow.displayName = "KilnClayRow";

export { KilnClayRow };
