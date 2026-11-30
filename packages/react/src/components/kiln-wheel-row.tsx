"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnWheel {
  id: string;
  /** Wheel as written, for example 4. */
  label: string;
  /** True when the wheel is free for the session. */
  free: boolean;
}

export interface KilnWheelRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Wheels in the studio. */
  wheels: KilnWheel[];
  /** Session as written, for example Thu 17 Oct, 18:00. */
  when: string;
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

/** A wheel booking row. A radio group of numbered wheels laid out as a grid, each saying Free, Taken or Selected in words with a mark. Taken wheels are disabled and dashed, arrow keys move among free wheels. The session time sits above the grid. Wheels are props, nothing is booked. */
const KilnWheelRow = React.forwardRef<HTMLDivElement, KilnWheelRowProps>(({ wheels, when, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = wheels.filter((w) => w.free);
  const { cur, pick, onKey } = useRadio(open.map((w) => w.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((w) => w.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <p className="mb-2 text-sm font-semibold text-foreground">{when}</p>
      <div role="radiogroup" aria-label="Wheel" className="grid grid-cols-3 gap-2">
        {wheels.map((w) => { const oi = open.findIndex((o) => o.id === w.id); const on = w.id === cur && w.free; return (
          <button key={w.id} type="button" role="radio" aria-checked={on} aria-disabled={!w.free} disabled={!w.free} data-id={w.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(w.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 flex-col items-center justify-center gap-0.5 rounded-md border-2 bg-card p-2 text-center transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !w.free && "border-dashed")}>
            <span className="text-sm font-semibold text-foreground">Wheel {w.label}</span>
            <span className="inline-flex items-center gap-1 text-xs text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!w.free ? "Taken" : on ? "Selected" : "Free"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `Wheel ${ch.label}, ${when}` : "Pick a wheel"}</p>
    </div>
  );
});
KilnWheelRow.displayName = "KilnWheelRow";

export { KilnWheelRow };
