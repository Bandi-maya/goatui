"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ArrowSet {
  id: string;
  /** Set as written, for example Wooden beginner set. */
  name: string;
  /** Arrows in the set. */
  count: number;
  /** Shaft length in inches. */
  inches: number;
  /** Sets left to borrow. */
  left: number;
}

export interface ArrowSetRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Arrow sets on offer. */
  sets: ArrowSet[];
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

/** An arrow set row. A radio group of arrow sets, each drawn as one slanted stroke for every arrow with the count and shaft length in words (6 arrows, 28 in) and the sets left (3 left, None left). Sets with none left are disabled and dashed. Selected in words with a mark, arrow keys move among available sets. Sets are props, nothing is advised. */
const ArrowSetRow = React.forwardRef<HTMLDivElement, ArrowSetRowProps>(({ sets, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = sets.filter((s) => s.left > 0);
  const { cur, pick, onKey } = useRadio(open.map((s) => s.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((s) => s.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Arrow set" className="flex flex-col gap-2">
        {sets.map((s) => { const ok = s.left > 0; const oi = open.findIndex((o) => o.id === s.id); const on = s.id === cur && ok; return (
          <button key={s.id} type="button" role="radio" aria-checked={on} aria-disabled={!ok} disabled={!ok} data-id={s.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !ok && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{s.name}</span><svg aria-hidden viewBox="0 0 48 12" className="my-1 h-3 text-foreground" style={{ width: `${Math.min(s.count, 12) * 8 + 8}px` }} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">{Array.from({ length: Math.min(s.count, 12) }, (_, k) => <path key={k} d={`M${2 + k * 4} 11L${5 + k * 4} 1`} />)}</svg><span className="block text-xs text-muted-foreground">{plural(s.count, "arrow")}, {s.inches} in</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!ok ? "None left" : on ? "Selected" : `${s.left} left`}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, ${plural(ch.count, "arrow")}, ${ch.inches} in` : "Pick an arrow set"}</p>
    </div>
  );
});
ArrowSetRow.displayName = "ArrowSetRow";

export { ArrowSetRow };
