"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CycleKind {
  id: string;
  name: string;
  /** Hire fee. Zero reads Included. */
  fee: number;
}

export interface FrameSize {
  id: string;
  /** Size label, for example M. */
  label: string;
  /** Rider height text, for example 170 to 180 cm. */
  fits: string;
}

export interface TourBikeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bike types on offer. */
  kinds: CycleKind[];
  /** Frame sizes on offer. */
  sizes: FrameSize[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled bike type id. */
  kind?: string;
  /** Initial bike type id when uncontrolled. */
  defaultKind?: string;
  /** Controlled frame size id. */
  size?: string;
  /** Initial frame size id when uncontrolled. */
  defaultSize?: string;
  /** Called with the bike type id. */
  onKindChange?: (id: string) => void;
  /** Called with the frame size id. */
  onSizeChange?: (id: string) => void;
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

/** A bike type and size row. Two radio groups, the bike type with its hire fee and the frame size with the height it is listed for. The choice is written out (Electric bike, size M, +$60.00). Arrow keys move within a group. Types, sizes and fees are props. */
const TourBikeRow = React.forwardRef<HTMLDivElement, TourBikeRowProps>(({ kinds, sizes, currency = "$", kind, defaultKind, size, defaultSize, onKindChange, onSizeChange, className, ...props }, ref) => {
  const k = useRadio(kinds.map((x) => x.id), kind, defaultKind, onKindChange);
  const s = useRadio(sizes.map((x) => x.id), size, defaultSize, onSizeChange);
  const ck = kinds.find((x) => x.id === k.cur);
  const cs = sizes.find((x) => x.id === s.cur);
  const item = "flex min-h-10 flex-1 flex-col items-start justify-center rounded-md border-2 bg-card px-3 py-1 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div role="radiogroup" aria-label="Bike type" className="flex flex-col gap-2">
        {kinds.map((x, i) => { const on = x.id === k.cur; return <button key={x.id} type="button" role="radio" aria-checked={on} data-id={x.id} tabIndex={on || (k.cur === undefined && i === 0) ? 0 : -1} onClick={() => k.pick(x.id)} onKeyDown={(e) => k.onKey(e, i)} className={cn(item, on ? "border-primary" : "border-border")}><span className="text-sm font-semibold text-foreground">{x.name}</span><span className="text-xs text-muted-foreground">{x.fee === 0 ? "Included" : `+${money(x.fee, currency)}`}</span></button>; })}
      </div>
      <div role="radiogroup" aria-label="Frame size" className="mt-2 flex flex-wrap gap-2">
        {sizes.map((x, i) => { const on = x.id === s.cur; return <button key={x.id} type="button" role="radio" aria-checked={on} data-id={x.id} tabIndex={on || (s.cur === undefined && i === 0) ? 0 : -1} onClick={() => s.pick(x.id)} onKeyDown={(e) => s.onKey(e, i)} className={cn(item, "min-w-[5rem]", on ? "border-primary" : "border-border")}><span className="text-sm font-semibold text-foreground">{x.label}</span><span className="text-xs text-muted-foreground">{x.fits}</span></button>; })}
      </div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{ck && cs && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{ck && cs ? `${ck.name}, size ${cs.label}${ck.fee > 0 ? `, +${money(ck.fee, currency)}` : ""}` : "Choose a bike type and size"}</p>
    </div>
  );
});
TourBikeRow.displayName = "TourBikeRow";

export { TourBikeRow };
