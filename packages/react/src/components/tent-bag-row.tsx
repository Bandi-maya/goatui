"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TentBag {
  id: string;
  /** Sleeping bag as written. */
  name: string;
  /** Comfort rating in degrees Celsius. */
  comfortC: number;
  /** Bags left on the shelf. */
  left: number;
}

export interface TentBagRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sleeping bags on the hire list. */
  bags: TentBag[];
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

/** A sleeping bag row. A radio group of bags, each with its comfort rating in degrees Celsius and the stock in words (5 left, Only 2 left, None left) and a mark when selected. Bags with none left are disabled and dashed, arrow keys move among the others. Ratings and stock are props from the shop, nothing is advised. */
const TentBagRow = React.forwardRef<HTMLDivElement, TentBagRowProps>(({ bags, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = bags.filter((b) => b.left > 0);
  const { cur, pick, onKey } = useRadio(open.map((b) => b.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((b) => b.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Sleeping bag" className="flex flex-col gap-2">
        {bags.map((b) => { const oi = open.findIndex((o) => o.id === b.id); const on = b.id === cur && b.left > 0; return (
          <button key={b.id} type="button" role="radio" aria-checked={on} aria-disabled={!(b.left > 0)} disabled={!(b.left > 0)} data-id={b.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(b.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !(b.left > 0) && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{b.name}</span><span className="block text-xs text-muted-foreground">Comfort {b.comfortC} C</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{b.left <= 0 ? "None left" : b.left <= 3 ? `Only ${b.left} left` : `${b.left} left`}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, comfort ${ch.comfortC} C` : "Pick a bag"}</p>
    </div>
  );
});
TentBagRow.displayName = "TentBagRow";

export { TentBagRow };
