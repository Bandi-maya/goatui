"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RangeSurface = "mat" | "grass";

export interface RangeSurfaceOption {
  id: RangeSurface;
  /** Bays left on this surface. Zero reads Full and disables it. */
  left: number;
  /** Note, for example Covered bays. */
  note?: string;
}

export interface RangeMatRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Surfaces on offer. */
  options: RangeSurfaceOption[];
  /** Controlled selected surface. */
  selected?: RangeSurface;
  /** Initial selected surface when uncontrolled. */
  defaultSelected?: RangeSurface;
  /** Called with the surface when the choice changes. */
  onSelectedChange?: (surface: RangeSurface) => void;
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
const SURF: Record<RangeSurface, { word: string; mark: string }> = { mat: { word: "Mat", mark: "M3 14h14M3 10h14M3 6h14" }, grass: { word: "Grass", mark: "M4 16v-6M8 16V6M12 16v-8M16 16v-5" } };

/** A mat or grass row. Two choices as a radio group, each with a small mark (lines for a mat, blades for grass), the bays left in words (4 bays left, Only 1 bay left, Full) and a note. Full is disabled and dashed. Selected in words with a tick, arrow keys move the choice. Counts are props. */
const RangeMatRow = React.forwardRef<HTMLDivElement, RangeMatRowProps>(({ options, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = options.filter((o) => o.left > 0);
  const { cur, pick, onKey } = useRadio(open.map((o) => o.id), selected, defaultSelected, onSelectedChange as ((id: string) => void) | undefined);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Hitting surface" className="grid grid-cols-2 gap-2">
        {options.map((o) => { const oi = open.findIndex((x) => x.id === o.id); const on = o.id === cur && o.left > 0; const full = o.left <= 0; return (
          <button key={o.id} type="button" role="radio" aria-checked={on} aria-disabled={full} disabled={full} data-id={o.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(o.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 flex-col items-center gap-1 rounded-md border-2 bg-card p-3 text-center transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", full ? "border-dashed border-border" : on ? "border-primary" : "border-border")}>
            <svg aria-hidden viewBox="0 0 20 20" className="h-6 w-6 text-foreground" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={SURF[o.id].mark} /></svg>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{SURF[o.id].word}</span>
            <span className="text-xs text-muted-foreground">{full ? "Full" : o.left === 1 ? "Only 1 bay left" : `${o.left} bays left`}</span>
            {o.note && <span className="text-xs text-muted-foreground">{o.note}</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{cur ? SURF[cur as RangeSurface].word : "Pick a surface"}</p>
    </div>
  );
});
RangeMatRow.displayName = "RangeMatRow";

export { RangeMatRow };
