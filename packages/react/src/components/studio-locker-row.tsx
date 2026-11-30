"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioLockerTerm {
  id: string;
  /** Term, for example One month. */
  label: string;
  /** Fee for the term. */
  fee: number;
}

export interface StudioLockerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Locker rental terms on offer. */
  terms: StudioLockerTerm[];
  /** Current locker number as written, when the member has one. */
  locker?: string;
  /** End date of the current rental as written. */
  endsOn?: string;
  /** Whole days left on the current rental, from the parent. Negative means ended. */
  daysLeft?: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected term id. */
  selected?: string;
  /** Initial selected term id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the term id when the choice changes. */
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
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A studio locker row. The current locker with its end date and a state in words (Locker 14 until 30 Nov, 12 days left, Ends in 3 days, Ended 2 days ago) with a frame from the plain, warning and destructive tokens, and a radio group of terms with their fees. Selected in words with a mark, arrow keys move the choice. Nothing is rented or charged here. */
const StudioLockerRow = React.forwardRef<HTMLDivElement, StudioLockerRowProps>(({ terms, locker, endsOn, daysLeft, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(terms.map((t) => t.id), selected, defaultSelected, onSelectedChange);
  const ch = terms.find((t) => t.id === cur);
  const has = locker !== undefined && daysLeft !== undefined;
  const tone = !has ? "plain" : daysLeft < 0 ? "destructive" : daysLeft <= 7 ? "warning" : "plain";
  const word = !has ? "No locker now" : daysLeft < 0 ? `Locker ${locker} ended ${plural(-daysLeft, "day")} ago` : daysLeft <= 7 ? `Locker ${locker} ends in ${plural(daysLeft, "day")}` : `Locker ${locker} until ${endsOn}, ${plural(daysLeft, "day")} left`;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <p className={cn("mb-2 rounded-md border-2 bg-card p-3 text-sm font-semibold text-foreground", FRAME[tone])}>{word}</p>
      <div role="radiogroup" aria-label="Rental term" className="flex flex-col gap-2">
        {terms.map((t, i) => { const on = t.id === cur; return (
          <button key={t.id} type="button" role="radio" aria-checked={on} data-id={t.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(t.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{t.label}</span><span className="block text-xs text-muted-foreground">{money(t.fee, currency)}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.label}, ${money(ch.fee, currency)}` : "Pick a term"}</p>
    </div>
  );
});
StudioLockerRow.displayName = "StudioLockerRow";

export { StudioLockerRow };
