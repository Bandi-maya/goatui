"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WalkBagOption {
  id: string;
  /** Option name, for example Bag sent to the next hut. */
  name: string;
  /** Limit text, for example Up to 12 kg. */
  limit?: string;
  /** Fee for the trip. Zero reads No fee. */
  fee: number;
}

export interface WalkLuggageRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Ways to handle luggage. */
  options: WalkBagOption[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected option id. */
  selected?: string;
  /** Initial selected option id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the option id when the choice changes. */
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

/** A luggage transfer row. A radio group of ways to handle luggage, such as carrying your own or a bag sent to the next hut, with the limit and fee in words. Selected in words with a mark, arrow keys move the choice. Options and fees are props. */
const WalkLuggageRow = React.forwardRef<HTMLDivElement, WalkLuggageRowProps>(({ options, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(options.map((o) => o.id), selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Luggage" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {options.map((o, i) => { const on = o.id === cur; return (
        <button key={o.id} type="button" role="radio" aria-checked={on} data-id={o.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(o.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
          <span><span className="block text-sm font-semibold text-foreground">{o.name}</span><span className="block break-words text-xs text-muted-foreground">{o.fee === 0 ? "No fee" : money(o.fee, currency)}{o.limit ? `, ${o.limit}` : ""}</span></span>
          {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
        </button>); })}
    </div>
  );
});
WalkLuggageRow.displayName = "WalkLuggageRow";

export { WalkLuggageRow };
