"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OpticThickness {
  id: string;
  /** Lens index as written, for example 1.67. */
  index: string;
  /** Edge thickness in millimetres, set by the shop for this prescription. */
  edgeMm: number;
  /** Extra fee. Zero reads Included. */
  fee?: number;
}

export interface OpticThickRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lens options on offer. */
  options: OpticThickness[];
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

/** A lens thickness row. A radio group of lens indexes, each with a bar whose length follows the edge thickness in millimetres against the thickest option, and the fee. Selected in words with a mark, arrow keys move the choice. Thicknesses and fees are props, nothing is calculated from a prescription. */
const OpticThickRow = React.forwardRef<HTMLDivElement, OpticThickRowProps>(({ options, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(options.map((o) => o.id), selected, defaultSelected, onSelectedChange);
  const big = Math.max(1, ...options.map((o) => o.edgeMm));
  const ch = options.find((o) => o.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Lens thickness" className="flex flex-col gap-2">
        {options.map((o, i) => { const on = o.id === cur; return (
          <button key={o.id} type="button" role="radio" aria-checked={on} data-id={o.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(o.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span className="min-w-0 flex-1"><span className="flex items-baseline justify-between gap-2"><span className="whitespace-nowrap text-sm font-semibold text-foreground">Index {o.index}</span><span className="text-xs text-muted-foreground">{o.edgeMm} mm edge, {o.fee && o.fee > 0 ? `+${money(o.fee, currency)}` : "Included"}</span></span><span aria-hidden className="mt-1 block h-2 rounded-sm border border-foreground"><span className="block h-full rounded-sm bg-foreground transition-all duration-200 ease-out" style={{ width: `${(o.edgeMm / big) * 100}%` }} /></span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `Index ${ch.index}, edge ${ch.edgeMm} mm` : "Pick a lens"}</p>
    </div>
  );
});
OpticThickRow.displayName = "OpticThickRow";

export { OpticThickRow };
