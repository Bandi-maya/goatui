"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OpticTint {
  id: string;
  /** Tint name, for example Grey. */
  name: string;
  /** Filter category from 0 to 4, set by the shop. */
  category: 0 | 1 | 2 | 3 | 4;
  /** Share of light that passes, from 0 to 100, set by the shop. */
  lightPercent: number;
  /** Note, for example Even tone. */
  note?: string;
}

export interface OpticTintRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tints on offer. */
  tints: OpticTint[];
  /** Controlled selected tint id. */
  selected?: string;
  /** Initial selected tint id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the tint id when the choice changes. */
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

/** A sunglass tint row. A radio group of tints, each with a small meter filled to the share of light that passes, the filter category and the percent in words, and a note. Selected in words with a mark, arrow keys move the choice. Categories and percents are props. */
const OpticTintRow = React.forwardRef<HTMLDivElement, OpticTintRowProps>(({ tints, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(tints.map((t) => t.id), selected, defaultSelected, onSelectedChange);
  const ch = tints.find((t) => t.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Sunglass tint" className="flex flex-col gap-2">
        {tints.map((t, i) => { const on = t.id === cur; return (
          <button key={t.id} type="button" role="radio" aria-checked={on} data-id={t.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(t.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span className="flex min-w-0 items-center gap-3"><span aria-hidden className="block h-3 w-10 shrink-0 overflow-hidden rounded-sm border-2 border-foreground"><span className="block h-full bg-foreground" style={{ width: `${Math.min(100, Math.max(0, t.lightPercent))}%` }} /></span><span className="min-w-0"><span className="block break-words text-sm font-semibold text-foreground">{t.name}</span><span className="block text-xs text-muted-foreground">Category {t.category}, {t.lightPercent}% light passes{t.note ? `, ${t.note}` : ""}</span></span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, category ${ch.category}, ${ch.lightPercent}% light passes` : "Pick a tint"}</p>
    </div>
  );
});
OpticTintRow.displayName = "OpticTintRow";

export { OpticTintRow };
