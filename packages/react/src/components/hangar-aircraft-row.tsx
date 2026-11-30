"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HangarAircraft {
  id: string;
  /** Registration as written, for example N123AB. */
  tail: string;
  /** Type as written, for example Cessna 172. */
  type: string;
  /** Seats in the aircraft. */
  seats: number;
  /** True when the school lists the aircraft as available for the slot. */
  available: boolean;
}

export interface HangarAircraftRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Aircraft on the school's list. */
  aircraft: HangarAircraft[];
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

/** An aircraft row. A radio group of the school's aircraft with the registration, type and seats, and Available, Not available or Selected in words with a mark. Aircraft that are not available are disabled and dashed, arrow keys move among the available ones. The list is a prop, nothing is booked. */
const HangarAircraftRow = React.forwardRef<HTMLDivElement, HangarAircraftRowProps>(({ aircraft, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = aircraft.filter((a) => a.available);
  const { cur, pick, onKey } = useRadio(open.map((a) => a.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((a) => a.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Aircraft" className="flex flex-col gap-2">
        {aircraft.map((a) => { const oi = open.findIndex((o) => o.id === a.id); const on = a.id === cur && a.available; return (
          <button key={a.id} type="button" role="radio" aria-checked={on} aria-disabled={!a.available} disabled={!a.available} data-id={a.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(a.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !a.available && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{a.tail}</span><span className="block text-xs text-muted-foreground">{a.type}, {plural(a.seats, "seat")}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!a.available ? "Not available" : on ? "Selected" : "Available"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.tail}, ${ch.type}` : "Pick an aircraft"}</p>
    </div>
  );
});
HangarAircraftRow.displayName = "HangarAircraftRow";

export { HangarAircraftRow };
