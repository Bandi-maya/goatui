"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnFiringSlot {
  id: string;
  /** Kiln as written, for example Kiln 2. */
  kiln: string;
  /** Firing day as written. */
  day: string;
  /** Cone as written, for example cone 6. */
  cone: string;
  /** Shelf spaces in the firing. */
  spaces: number;
  /** Spaces already taken. */
  taken: number;
}

export interface KilnFiringRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Firings on offer. */
  slots: KilnFiringSlot[];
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
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A firing slot row. A radio group of kiln firings, each with one cell for every shelf space (taken cells filled), the spaces left in words (3 spaces left, Full) and the cone. Full firings are disabled and dashed. Selected in words with a mark, arrow keys move among open firings. Firings are props, nothing is booked. */
const KilnFiringRow = React.forwardRef<HTMLDivElement, KilnFiringRowProps>(({ slots, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = slots.filter((s) => s.taken < s.spaces);
  const { cur, pick, onKey } = useRadio(open.map((s) => s.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((s) => s.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Firing" className="flex flex-col gap-2">
        {slots.map((s) => { const ok = s.taken < s.spaces; const oi = open.findIndex((o) => o.id === s.id); const on = s.id === cur && ok; const left = s.spaces - s.taken; return (
          <button key={s.id} type="button" role="radio" aria-checked={on} aria-disabled={!ok} disabled={!ok} data-id={s.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !ok && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{s.kiln}, {s.day}</span><span aria-hidden className="mt-1 flex flex-wrap gap-0.5">{Array.from({ length: s.spaces }, (_, k) => <span key={k} className={cn("block h-2 w-3 rounded-md border-2 border-foreground", k < s.taken ? "bg-foreground" : "bg-card")} />)}</span><span className="block text-xs text-muted-foreground">{s.cone}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!ok ? "Full" : on ? "Selected" : plural(left, "space") + " left"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.kiln}, ${ch.day}, ${ch.cone}` : "Pick a firing"}</p>
    </div>
  );
});
KilnFiringRow.displayName = "KilnFiringRow";

export { KilnFiringRow };
