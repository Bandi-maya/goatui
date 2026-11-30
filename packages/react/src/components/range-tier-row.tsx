"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RangeTier {
  id: string;
  /** Tier name, for example Gold. */
  name: string;
  /** Price each month. */
  monthly: number;
  /** Buckets included each month. */
  buckets: number;
  /** Note, for example Lessons at member rates. */
  note?: string;
}

export interface RangeTierRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Membership tiers. */
  tiers: RangeTier[];
  /** Id of the tier the member holds now. */
  currentId?: string;
  /** Currency symbol. Defaults to $. */
  currency?: string;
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

/** A membership tier row. A radio group of tiers with the monthly price, the buckets included and a note, the tier held now marked Current in words, and a bar of buckets against the largest tier. A line writes the chosen tier and says whether it is the current one. Selected in words with a mark, arrow keys move the choice. Tiers are props, nothing is changed. */
const RangeTierRow = React.forwardRef<HTMLDivElement, RangeTierRowProps>(({ tiers, currentId, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(tiers.map((t) => t.id), selected, defaultSelected ?? currentId, onSelectedChange);
  const big = Math.max(1, ...tiers.map((t) => t.buckets));
  const ch = tiers.find((t) => t.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Membership tier" className="flex flex-col gap-2">
        {tiers.map((t, i) => { const on = t.id === cur; return (
          <button key={t.id} type="button" role="radio" aria-checked={on} data-id={t.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(t.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span className="min-w-0 flex-1"><span className="flex flex-wrap items-baseline justify-between gap-x-2"><span className="text-sm font-semibold text-foreground">{t.name}{t.id === currentId ? " (Current)" : ""}</span><span className="text-xs text-foreground">{money(t.monthly, currency)} a month</span></span><span className="block text-xs text-muted-foreground">{t.buckets} buckets{t.note ? `, ${t.note}` : ""}</span><span aria-hidden className="mt-1 block h-2 rounded-sm border border-foreground"><span className="block h-full bg-foreground" style={{ width: `${(t.buckets / big) * 100}%` }} /></span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, ${money(ch.monthly, currency)} a month, ${ch.id === currentId ? "your current tier" : "not your current tier"}` : "Pick a tier"}</p>
    </div>
  );
});
RangeTierRow.displayName = "RangeTierRow";

export { RangeTierRow };
