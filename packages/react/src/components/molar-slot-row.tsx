"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MolarSlot {
  id: string;
  /** Time as written, for example Thu 09:30. */
  time: string;
  /** Dentist or hygienist as written. */
  with: string;
  /** Length in minutes. */
  minutes: number;
  /** True when the slot is open. */
  open: boolean;
}

export interface MolarSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Slots on the clinic's list. */
  slots: MolarSlot[];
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

/** An appointment slot row. A radio group of the clinic's slots with the time, who it is with and the length in minutes, and Open, Taken or Selected in words with a mark. Taken slots are disabled and dashed, arrow keys move among open ones. The list is a prop, nothing is booked. */
const MolarSlotRow = React.forwardRef<HTMLDivElement, MolarSlotRowProps>(({ slots, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = slots.filter((s) => s.open);
  const { cur, pick, onKey } = useRadio(open.map((s) => s.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((s) => s.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Appointment slot" className="flex flex-col gap-2">
        {slots.map((s) => { const oi = open.findIndex((o) => o.id === s.id); const on = s.id === cur && s.open; return (
          <button key={s.id} type="button" role="radio" aria-checked={on} aria-disabled={!s.open} disabled={!s.open} data-id={s.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !s.open && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{s.time}</span><span className="block text-xs text-muted-foreground">With {s.with}, {s.minutes} min</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!s.open ? "Taken" : on ? "Selected" : "Open"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.time}, with ${ch.with}` : "Pick a slot"}</p>
    </div>
  );
});
MolarSlotRow.displayName = "MolarSlotRow";

export { MolarSlotRow };
