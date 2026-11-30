"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HearDomeSize {
  id: string;
  /** Size label, for example M. */
  label: string;
  /** Width in millimetres. */
  mm?: number;
}

export interface HearDomeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Dome sizes on offer. */
  sizes: HearDomeSize[];
  /** Dome type as written, for example Closed dome. */
  domeType?: string;
  /** Controlled left ear size id. */
  left?: string;
  /** Initial left ear size id when uncontrolled. */
  defaultLeft?: string;
  /** Called with the size id when the left ear changes. */
  onLeftChange?: (id: string) => void;
  /** Controlled right ear size id. */
  right?: string;
  /** Initial right ear size id when uncontrolled. */
  defaultRight?: string;
  /** Called with the size id when the right ear changes. */
  onRightChange?: (id: string) => void;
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

/** A dome size row. Two groups of size buttons, one for the left ear and one for the right, each with the size and its width, the chosen size filled with a tick. A line says the sizes (Left M, right L) and whether they are the same. Arrow keys move the choice in a group. */
const HearDomeRow = React.forwardRef<HTMLDivElement, HearDomeRowProps>(({ sizes, domeType, left, defaultLeft, onLeftChange, right, defaultRight, onRightChange, className, ...props }, ref) => {
  const ids = sizes.map((s) => s.id);
  const L = useRadio(ids, left, defaultLeft, onLeftChange);
  const R = useRadio(ids, right, defaultRight, onRightChange);
  const name = (id?: string) => sizes.find((s) => s.id === id)?.label;
  const group = (title: string, g: typeof L) => (
    <div className="mt-2 first:mt-0"><p className="mb-1 text-sm font-semibold text-foreground">{title}</p>
      <div role="radiogroup" aria-label={`${title} dome size`} className="flex flex-wrap gap-1">
        {sizes.map((s, i) => { const on = s.id === g.cur; return (
          <button key={s.id} type="button" role="radio" aria-checked={on} data-id={s.id} tabIndex={on || (g.cur === undefined && i === 0) ? 0 : -1} onClick={() => g.pick(s.id)} onKeyDown={(e) => g.onKey(e, i)} className={cn("flex min-h-10 min-w-14 flex-col items-center rounded-md border-2 px-2 py-1 text-center transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{s.label}</span>
            {s.mm !== undefined && <span className="text-xs text-muted-foreground">{s.mm} mm</span>}
          </button>); })}
      </div></div>
  );
  const l = name(L.cur); const r = name(R.cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      {domeType && <p className="mb-2 text-xs text-muted-foreground">{domeType}</p>}
      {group("Left ear", L)}
      {group("Right ear", R)}
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{l && r ? `Left ${l}, right ${r}, ${L.cur === R.cur ? "same size" : "sizes differ"}` : "Pick a size for each ear"}</p>
    </div>
  );
});
HearDomeRow.displayName = "HearDomeRow";

export { HearDomeRow };
