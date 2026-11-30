"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DiveTankOption {
  id: string;
  name: string;
  /** Extra fee. Zero reads Included. */
  fee: number;
  /** Note, for example 12 litre steel. */
  note?: string;
}

export interface DiveTankRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tank options. */
  tanks: DiveTankOption[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Lowest weight in kilograms. Defaults to 0. */
  minWeight?: number;
  /** Highest weight in kilograms. Defaults to 14. */
  maxWeight?: number;
  /** Controlled tank id. */
  tank?: string;
  /** Initial tank id when uncontrolled. */
  defaultTank?: string;
  /** Controlled weight in kilograms. */
  weight?: number;
  /** Initial weight in kilograms when uncontrolled. Defaults to 4. */
  defaultWeight?: number;
  /** Called with the tank id. */
  onTankChange?: (id: string) => void;
  /** Called with the weight in kilograms. */
  onWeightChange?: (kg: number) => void;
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
const useCount = (value: number | undefined, def: number, min: number, max: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  const set = (n: number) => { const c = Math.min(max, Math.max(min, n)); if (value === undefined) setInner(c); on?.(c); };
  return [cur, set] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A tank and weights row. A radio group of tanks with the fee, and a stepper for the weights the diver asks for, in kilograms, that stops at the lowest and highest given. Written out as Tank, weights 6 kg. It records a request only, no amount is advised. */
const DiveTankRow = React.forwardRef<HTMLDivElement, DiveTankRowProps>(({ tanks, currency = "$", minWeight = 0, maxWeight = 14, tank, defaultTank, weight, defaultWeight = 4, onTankChange, onWeightChange, className, ...props }, ref) => {
  const t = useRadio(tanks.map((x) => x.id), tank, defaultTank, onTankChange);
  const [w, setW] = useCount(weight, defaultWeight, minWeight, maxWeight, onWeightChange);
  const ch = tanks.find((x) => x.id === t.cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div role="radiogroup" aria-label="Tank" className="flex flex-col gap-2">
        {tanks.map((x, i) => { const on = x.id === t.cur; return (
          <button key={x.id} type="button" role="radio" aria-checked={on} data-id={x.id} tabIndex={on || (t.cur === undefined && i === 0) ? 0 : -1} onClick={() => t.pick(x.id)} onKeyDown={(e) => t.onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{x.name}</span><span className="block break-words text-xs text-muted-foreground">{x.fee === 0 ? "Included" : `+${money(x.fee, currency)}`}{x.note ? `, ${x.note}` : ""}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <div className="mt-2 flex items-center justify-between gap-2"><p className="text-sm font-semibold text-foreground">Weights</p><div className="flex items-center gap-2"><button type="button" aria-label="Less weight" disabled={w <= minWeight} onClick={() => setW(w - 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">-</button><span aria-hidden className="min-w-[3rem] text-center text-sm font-semibold text-foreground">{w} kg</span><button type="button" aria-label="More weight" disabled={w >= maxWeight} onClick={() => setW(w + 1)} className="min-h-10 min-w-10 shrink-0 rounded-md border-2 border-primary text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">+</button></div></div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, weights ${w} kg` : `No tank chosen, weights ${w} kg`}</p>
    </div>
  );
});
DiveTankRow.displayName = "DiveTankRow";

export { DiveTankRow };
