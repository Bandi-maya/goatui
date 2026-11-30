"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FadeService {
  id: string;
  /** Service as written, for example Skin fade. */
  name: string;
  /** Length in minutes. */
  minutes: number;
  /** Price of the service. */
  price: number;
  /** True when the shop offers the service today. */
  open: boolean;
}

export interface FadeServiceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Services on the shop's list. */
  services: FadeService[];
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

/** A service row. A radio group of the shop's services with the length in minutes and the price, and Selected or Not offered today in words with a mark. Services not offered are disabled and dashed, arrow keys move among the others. Prices and lengths are props, nothing is charged. */
const FadeServiceRow = React.forwardRef<HTMLDivElement, FadeServiceRowProps>(({ services, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = services.filter((s) => s.open);
  const { cur, pick, onKey } = useRadio(open.map((s) => s.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((s) => s.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Service" className="flex flex-col gap-2">
        {services.map((s) => { const oi = open.findIndex((o) => o.id === s.id); const on = s.id === cur && s.open; return (
          <button key={s.id} type="button" role="radio" aria-checked={on} aria-disabled={!s.open} disabled={!s.open} data-id={s.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !s.open && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{s.name}</span><span className="block text-xs text-muted-foreground">{s.minutes} min</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!s.open ? "Not offered today" : money(s.price, currency)}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, ${ch.minutes} min, ${money(ch.price, currency)}` : "Pick a service"}</p>
    </div>
  );
});
FadeServiceRow.displayName = "FadeServiceRow";

export { FadeServiceRow };
