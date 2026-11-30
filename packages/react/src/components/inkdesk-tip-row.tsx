"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkdeskTipRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bill the tip is worked out on. */
  total: number;
  /** Tip percents on offer. Defaults to 10, 15 and 20. */
  percents?: number[];
  /** Currency symbol. */
  currency?: string;
  /** Controlled choice: a percent as text, or none. */
  selected?: string;
  /** Initial choice when uncontrolled. */
  defaultSelected?: string;
  /** Called with the choice when it changes. */
  onSelectedChange?: (id: string) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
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

/** A tip choice row. A radio group of tip percents and No tip, each with the amount in words, a tick when selected, arrow keys move among them. A line gives the tip and the bill with it (Tip 15%, $9.00, $69.00 in all, or No tip, $60.00). The bill is a prop, nothing is charged. */
const InkdeskTipRow = React.forwardRef<HTMLDivElement, InkdeskTipRowProps>(({ total, percents = [10, 15, 20], currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const opts = [...percents.map((p) => ({ id: String(p), label: `${p}%`, amt: Number(((total * p) / 100).toFixed(2)) })), { id: "none", label: "No tip", amt: 0 }];
  const { cur, pick, onKey } = useRadio(opts.map((o) => o.id), selected, defaultSelected, onSelectedChange);
  const ch = opts.find((o) => o.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Tip" className="grid grid-cols-2 gap-2">
        {opts.map((o, i) => { const on = o.id === cur; return (
          <button key={o.id} type="button" role="radio" aria-checked={on} data-id={o.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(o.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>
            <span className="text-sm font-semibold text-foreground">{o.label}</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{money(o.amt, currency)}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? (ch.id === "none" ? `No tip, ${money(total, currency)}` : `Tip ${ch.label}, ${money(ch.amt, currency)}, ${money(total + ch.amt, currency)} in all`) : "Pick a tip"}</p>
    </div>
  );
});
InkdeskTipRow.displayName = "InkdeskTipRow";

export { InkdeskTipRow };
