"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnPickupWindow {
  id: string;
  /** Day as written. */
  day: string;
  /** Time window as written. */
  time: string;
  /** True when the window can be chosen. */
  open: boolean;
}

export interface KilnPickupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Collection windows. */
  windows: KilnPickupWindow[];
  /** Finished pieces waiting to be collected. */
  piecesReady: number;
  /** Last day to collect, as written. */
  lastDay?: string;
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

/** A pickup window row. A line saying how many finished pieces are ready and the last day to collect, then a radio group of collection windows that say Open, Closed or Selected in words with a mark. Closed windows are disabled and dashed, arrow keys move among open windows. Windows are props, nothing is booked. */
const KilnPickupRow = React.forwardRef<HTMLDivElement, KilnPickupRowProps>(({ windows, piecesReady, lastDay, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = windows.filter((w) => w.open);
  const { cur, pick, onKey } = useRadio(open.map((w) => w.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((w) => w.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <p className="mb-2 text-sm font-semibold text-foreground">{plural(piecesReady, "piece")} ready{lastDay ? `, collect by ${lastDay}` : ""}</p>
      <div role="radiogroup" aria-label="Pickup window" className="flex flex-col gap-2">
        {windows.map((w) => { const oi = open.findIndex((o) => o.id === w.id); const on = w.id === cur && w.open; return (
          <button key={w.id} type="button" role="radio" aria-checked={on} aria-disabled={!w.open} disabled={!w.open} data-id={w.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(w.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !w.open && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{w.day}</span><span className="block text-xs text-muted-foreground">{w.time}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!w.open ? "Closed" : on ? "Selected" : "Open"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.day}, ${ch.time}` : "Pick a window"}</p>
    </div>
  );
});
KilnPickupRow.displayName = "KilnPickupRow";

export { KilnPickupRow };
