"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type RangeBayState = "free" | "taken" | "held";

export interface RangeBay {
  id: string;
  /** Bay number as written, for example 7. */
  number: string;
  /** Free, taken or held, set by the range. */
  state: RangeBayState;
}

export interface RangeBayRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bays on the range. */
  bays: RangeBay[];
  /** Controlled selected bay id. */
  selected?: string;
  /** Initial selected bay id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the bay id when the choice changes. */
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
const BAY_WORD: Record<RangeBayState, string> = { free: "Free", taken: "Taken", held: "Held" };

/** A bay number row. A grid of bays as a radio group, each with its number and Free, Taken or Held in words. Taken and held bays are disabled and drawn dashed, the chosen bay has a tick and a primary border, and a line says the chosen bay or Pick a bay. Arrow keys move between free bays. States are props. */
const RangeBayRow = React.forwardRef<HTMLDivElement, RangeBayRowProps>(({ bays, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const free = bays.filter((b) => b.state === "free");
  const { cur, pick, onKey } = useRadio(free.map((b) => b.id), selected, defaultSelected, onSelectedChange);
  const ch = bays.find((b) => b.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Bay" className="grid grid-cols-4 gap-2">
        {bays.map((b) => { const fi = free.findIndex((f) => f.id === b.id); const on = b.id === cur && b.state === "free"; const off = b.state !== "free"; return (
          <button key={b.id} type="button" role="radio" aria-checked={on} aria-disabled={off} disabled={off} data-id={b.id} tabIndex={on || (cur === undefined && fi === 0) ? 0 : -1} onClick={() => pick(b.id)} onKeyDown={(e) => onKey(e, fi)} className={cn("flex min-h-10 flex-col items-center justify-center rounded-md border-2 bg-card p-1 text-center transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", off ? "border-dashed border-border" : on ? "border-primary" : "border-border")}>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{b.number}</span>
            <span className="text-xs text-muted-foreground">{BAY_WORD[b.state]}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `Bay ${ch.number}` : "Pick a bay"}</p>
    </div>
  );
});
RangeBayRow.displayName = "RangeBayRow";

export { RangeBayRow };
