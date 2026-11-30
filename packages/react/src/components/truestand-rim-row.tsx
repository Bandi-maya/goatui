"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TruestandRimRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rim sizes on offer. */
  rims: TruestandRim[];
  /** Controlled rim id. */
  selected?: string;
  /** Initial rim id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the id when the choice changes. */
  onSelectedChange?: (id: string) => void;
}

export interface TruestandRim {
  id: string;
  /** Name as written, for example 700c. */
  name: string;
  /** Bead seat diameter in millimetres. */
  mm: number;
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

/** A rim size row. A radio group of rim sizes with the bead seat diameter in millimetres, a tick when selected, arrow keys move among them, and a line in words (622 mm, 700c, or Pick a rim). Sizes are props from the stand, nothing is ordered. */
const TruestandRimRow = React.forwardRef<HTMLDivElement, TruestandRimRowProps>(({ rims, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(rims.map((r) => r.id), selected, defaultSelected, onSelectedChange);
  const ch = rims.find((r) => r.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Rim size" className="flex gap-2">
        {rims.map((r, i) => { const on = r.id === cur; return (
          <button key={r.id} type="button" role="radio" aria-checked={on} data-id={r.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(r.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 items-center justify-center rounded-md border-2 bg-card text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 flex-1 flex-col gap-0 py-1", on ? "border-primary" : "border-border")}><span className="inline-flex items-center gap-1">{on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{r.name}</span><span className="text-xs font-normal text-muted-foreground">{`${r.mm} mm`}</span></button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.mm} mm, ${ch.name}` : "Pick a rim"}</p>
    </div>
  );
});
TruestandRimRow.displayName = "TruestandRimRow";

export { TruestandRimRow };
