"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CookClassType {
  id: string;
  /** Class name, for example Fresh pasta. */
  name: string;
  /** Length text, for example 3 hours. */
  length: string;
  /** Price per person. */
  price: number;
  /** Format, for example Hands on or Demonstration. */
  format?: string;
}

export interface CookTypeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Class and workshop types on offer. */
  types: CookClassType[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected type id. */
  selected?: string;
  /** Initial selected type id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the type id when the choice changes. */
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

/** A class type row. A radio group of class and workshop types with the length, the format and the price per person, Selected in words with a mark, arrow keys move the choice. The pick is written out (Fresh pasta, 3 hours, $65.00 each). Types and prices are props. */
const CookTypeRow = React.forwardRef<HTMLDivElement, CookTypeRowProps>(({ types, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(types.map((t) => t.id), selected, defaultSelected, onSelectedChange);
  const ch = types.find((t) => t.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Class type" className="flex flex-col gap-2">
        {types.map((t, i) => { const on = t.id === cur; return (
          <button key={t.id} type="button" role="radio" aria-checked={on} data-id={t.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(t.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{t.name}</span><span className="block break-words text-xs text-muted-foreground">{t.length}{t.format ? `, ${t.format}` : ""}, {money(t.price, currency)} each</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, ${ch.length}, ${money(ch.price, currency)} each` : "Pick a class"}</p>
    </div>
  );
});
CookTypeRow.displayName = "CookTypeRow";

export { CookTypeRow };
