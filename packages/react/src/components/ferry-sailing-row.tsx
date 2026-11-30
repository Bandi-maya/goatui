"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FerrySailing {
  id: string;
  /** Departure time text. */
  departs: string;
  /** Arrival time text. */
  arrives: string;
  /** Crossing time text, for example 2 h 15 min. */
  duration: string;
  /** Vessel name. */
  vessel?: string;
}

export interface FerrySailingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Departure port. */
  from: string;
  /** Arrival port. */
  to: string;
  /** Sailings on the day. */
  sailings: FerrySailing[];
  /** Controlled selected sailing id. */
  selected?: string;
  /** Initial selected sailing id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the sailing id when the choice changes. */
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

/** A sailing time and route row. The route as From, a line, To, then each sailing as a radio with the times, the crossing time and the vessel. The picked sailing is written out (Sailing 2 of 3, 14:30 to 16:45, 2 h 15 min). Times are props, nothing is worked out. */
const FerrySailingRow = React.forwardRef<HTMLDivElement, FerrySailingRowProps>(({ from, to, sailings, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(sailings.map((s) => s.id), selected, defaultSelected, onSelectedChange);
  const i = sailings.findIndex((s) => s.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground"><span className="min-w-0 break-words">{from}</span><span aria-hidden className="h-0.5 min-w-[1.5rem] flex-1 bg-border" /><span className="min-w-0 break-words text-right">{to}</span></div>
      <div role="radiogroup" aria-label="Sailing" className="flex flex-col gap-2">
        {sailings.map((s, k) => { const on = s.id === cur; return (
          <button key={s.id} type="button" role="radio" aria-checked={on} data-id={s.id} tabIndex={on || (cur === undefined && k === 0) ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => onKey(e, k)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{s.departs} to {s.arrives}</span><span className="block break-words text-xs text-muted-foreground">{s.duration}{s.vessel ? `, ${s.vessel}` : ""}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{i >= 0 ? `Sailing ${i + 1} of ${sailings.length}, ${sailings[i].departs} to ${sailings[i].arrives}, ${sailings[i].duration}` : "Pick a sailing"}</p>
    </div>
  );
});
FerrySailingRow.displayName = "FerrySailingRow";

export { FerrySailingRow };
