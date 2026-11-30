"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SkeinNeedle {
  id: string;
  /** Size in millimetres. */
  mm: number;
  /** Pairs left on the shelf. */
  left: number;
}

export interface SkeinNeedleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Needle sizes on the shelf. */
  needles: SkeinNeedle[];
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

/** A needle size row. A radio group of sizes in millimetres with the stock in words (6 left, Only 2 left, None left) and a mark when selected. Sizes with none left are disabled and dashed, arrow keys move among the others. Sizes and stock are props from the shelf, nothing is advised. */
const SkeinNeedleRow = React.forwardRef<HTMLDivElement, SkeinNeedleRowProps>(({ needles, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = needles.filter((n) => n.left > 0);
  const { cur, pick, onKey } = useRadio(open.map((n) => n.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((n) => n.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Needle size" className="flex flex-col gap-2">
        {needles.map((n) => { const oi = open.findIndex((o) => o.id === n.id); const on = n.id === cur && n.left > 0; return (
          <button key={n.id} type="button" role="radio" aria-checked={on} aria-disabled={!(n.left > 0)} disabled={!(n.left > 0)} data-id={n.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(n.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !(n.left > 0) && "border-dashed")}>
            <span className="text-sm font-semibold text-foreground">{n.mm} mm</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{n.left <= 0 ? "None left" : n.left <= 3 ? `Only ${n.left} left` : `${n.left} left`}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.mm} mm needles` : "Pick a needle size"}</p>
    </div>
  );
});
SkeinNeedleRow.displayName = "SkeinNeedleRow";

export { SkeinNeedleRow };
