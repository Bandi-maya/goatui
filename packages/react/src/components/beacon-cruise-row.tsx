"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeaconTrip {
  id: string;
  /** Departure time as written. */
  time: string;
  /** Boat as written. */
  boat: string;
  /** Seats left. */
  left: number;
}

export interface BeaconCruiseRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Coastal trips on the desk's list. */
  trips: BeaconTrip[];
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

/** A coastal trip row. A radio group of departures with the boat and the seats left in words (8 seats left, Only 2 left, Full) and a mark when selected. Full trips are disabled and dashed, arrow keys move among the others. Trips are props from the desk, nothing is booked. */
const BeaconCruiseRow = React.forwardRef<HTMLDivElement, BeaconCruiseRowProps>(({ trips, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = trips.filter((t) => t.left > 0);
  const { cur, pick, onKey } = useRadio(open.map((t) => t.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((t) => t.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Coastal trip" className="flex flex-col gap-2">
        {trips.map((t) => { const oi = open.findIndex((o) => o.id === t.id); const on = t.id === cur && t.left > 0; return (
          <button key={t.id} type="button" role="radio" aria-checked={on} aria-disabled={!(t.left > 0)} disabled={!(t.left > 0)} data-id={t.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(t.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !(t.left > 0) && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{t.time}</span><span className="block text-xs text-muted-foreground">{t.boat}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{t.left <= 0 ? "Full" : t.left <= 3 ? `Only ${t.left} left` : `${plural(t.left, "seat")} left`}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.time}, ${ch.boat}` : "Pick a trip"}</p>
    </div>
  );
});
BeaconCruiseRow.displayName = "BeaconCruiseRow";

export { BeaconCruiseRow };
