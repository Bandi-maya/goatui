"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FadeBarber {
  id: string;
  /** Name as written. */
  name: string;
  /** Specialty as written, for example Skin fades. */
  specialty: string;
  /** Next free time as written. */
  nextFree?: string;
  /** True when the barber is in today. */
  open: boolean;
}

export interface FadeBarberRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Barbers on the shop's list. */
  barbers: FadeBarber[];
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

/** A barber row. A radio group of the shop's barbers with the specialty and the next free time, and Free from, Off today or Selected in words with a mark. Barbers who are off are disabled and dashed, arrow keys move among the others. The list is a prop, nothing is booked. */
const FadeBarberRow = React.forwardRef<HTMLDivElement, FadeBarberRowProps>(({ barbers, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = barbers.filter((b) => b.open);
  const { cur, pick, onKey } = useRadio(open.map((b) => b.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((b) => b.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Barber" className="flex flex-col gap-2">
        {barbers.map((b) => { const oi = open.findIndex((o) => o.id === b.id); const on = b.id === cur && b.open; return (
          <button key={b.id} type="button" role="radio" aria-checked={on} aria-disabled={!b.open} disabled={!b.open} data-id={b.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(b.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !b.open && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{b.name}</span><span className="block text-xs text-muted-foreground">{b.specialty}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!b.open ? "Off today" : on ? "Selected" : b.nextFree ? `Free from ${b.nextFree}` : "In today"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, ${ch.specialty.toLowerCase()}` : "Pick a barber"}</p>
    </div>
  );
});
FadeBarberRow.displayName = "FadeBarberRow";

export { FadeBarberRow };
