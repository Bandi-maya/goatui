"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PrintSize {
  id: string;
  /** Size label, for example 10 x 15 cm. */
  label: string;
  /** Width in the unit given. */
  width: number;
  /** Height in the unit given. */
  height: number;
  /** Price for one print. */
  price: number;
}

export interface PrintSizeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Print sizes on offer. */
  sizes: PrintSize[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected size id. */
  selected?: string;
  /** Initial selected size id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the size id when the choice changes. */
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

/** A print size row. A radio group where each size is drawn as a box in the right proportions, scaled against the largest size, with the label and the price for one print. Selected in words with a mark, arrow keys move the choice, and the pick is written out. Sizes and prices are props. */
const PrintSizeRow = React.forwardRef<HTMLDivElement, PrintSizeRowProps>(({ sizes, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(sizes.map((s) => s.id), selected, defaultSelected, onSelectedChange);
  const big = Math.max(1, ...sizes.map((s) => Math.max(s.width, s.height)));
  const ch = sizes.find((s) => s.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Print size" className="flex flex-col gap-2">
        {sizes.map((s, i) => { const on = s.id === cur; return (
          <button key={s.id} type="button" role="radio" aria-checked={on} data-id={s.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span className="flex min-w-0 items-center gap-3"><span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center"><span className={cn("block rounded-sm border-2", on ? "border-primary" : "border-foreground")} style={{ width: `${(s.width / big) * 100}%`, height: `${(s.height / big) * 100}%` }} /></span><span className="min-w-0"><span className="block break-words text-sm font-semibold text-foreground">{s.label}</span><span className="block text-xs text-muted-foreground">{money(s.price, currency)} each</span></span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.label}, ${money(ch.price, currency)} each` : "Pick a size"}</p>
    </div>
  );
});
PrintSizeRow.displayName = "PrintSizeRow";

export { PrintSizeRow };
