"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SailingClass {
  id: string;
  name: string;
  /** Extra price over the base fare. Zero or omitted reads as No extra. */
  extra?: number;
  /** Places left. Supplied by the parent. */
  left: number;
  /** What the class gives, from the operator. */
  detail?: string;
}

export interface SailingClassRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Classes on offer, for example seat, reclining seat, cabin. */
  classes: SailingClass[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Places left at or under which it says Only N left. Defaults to 3. */
  lowAt?: number;
  /** Controlled selected class id. */
  selected?: string;
  /** Initial selected class id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the class id when the choice changes. */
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

/** A cabin or seat class row. A radio group of classes with the extra price, what the class gives and the places left in words (8 places left, Only 2 left, Sold out). Sold out classes are disabled. Selected with a mark, arrow keys move the choice. */
const SailingClassRow = React.forwardRef<HTMLDivElement, SailingClassRowProps>(({ classes, currency = "$", lowAt = 3, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(classes.map((c) => c.id), selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Cabin or seat class" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {classes.map((c, i) => {
        const on = c.id === cur;
        const out = c.left <= 0;
        return (
          <button key={c.id} type="button" role="radio" aria-checked={on} disabled={out} data-id={c.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(c.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : !out && c.left <= lowAt ? "border-warning" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{c.name}, {c.extra ? `+${money(c.extra, currency)}` : "No extra"}</span>{c.detail && <span className="block text-xs text-muted-foreground">{c.detail}</span>}<span className="block text-xs font-semibold text-foreground">{out ? "Sold out" : c.left <= lowAt ? `Only ${c.left} left` : `${c.left} places left`}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>
        );
      })}
    </div>
  );
});
SailingClassRow.displayName = "SailingClassRow";

export { SailingClassRow };
