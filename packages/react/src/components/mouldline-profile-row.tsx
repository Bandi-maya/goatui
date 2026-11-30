"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MouldlineProfileRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Moulding profiles on offer. */
  profiles: MouldlineProfile[];
  /** Currency symbol. */
  currency?: string;
  /** Controlled profile id. */
  selected?: string;
  /** Initial profile id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the id when the choice changes. */
  onSelectedChange?: (id: string) => void;
}

export interface MouldlineProfile {
  id: string;
  /** Profile as written, for example Walnut. */
  name: string;
  /** Width in millimetres. */
  widthMm: number;
  /** Depth in millimetres. */
  depthMm: number;
  /** Price for one metre. */
  price: number;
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

/** A moulding profile row. A radio group of profiles, each with its cross section drawn in proportion, the width and depth in millimetres, the price for a metre and a tick when selected, arrow keys move among them. A line gives the choice (Walnut, 30 x 22 mm, $14.00 a m) or Pick a profile. Profiles are props from the shop, nothing is ordered. */
const MouldlineProfileRow = React.forwardRef<HTMLDivElement, MouldlineProfileRowProps>(({ profiles, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(profiles.map((p) => p.id), selected, defaultSelected, onSelectedChange);
  const ch = profiles.find((p) => p.id === cur);
  const mx = Math.max(...profiles.map((p) => Math.max(p.widthMm, p.depthMm)), 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Moulding profile" className="flex flex-col gap-2">
        {profiles.map((p, i) => { const on = p.id === cur; return (
          <button key={p.id} type="button" role="radio" aria-checked={on} data-id={p.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(p.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>
            <span className="flex items-center gap-3"><span aria-hidden className="flex h-10 w-12 items-end"><span className="rounded-md border-2 border-foreground bg-muted" style={{ width: `${(p.widthMm / mx) * 100}%`, height: `${(p.depthMm / mx) * 100}%` }} /></span><span><span className="block text-sm font-semibold text-foreground">{p.name}</span><span className="block text-xs text-muted-foreground">{`${p.widthMm} x ${p.depthMm} mm`}</span></span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{`${money(p.price, currency)} a m`}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, ${ch.widthMm} x ${ch.depthMm} mm, ${money(ch.price, currency)} a m` : "Pick a profile"}</p>
    </div>
  );
});
MouldlineProfileRow.displayName = "MouldlineProfileRow";

export { MouldlineProfileRow };
