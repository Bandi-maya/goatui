"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RangeLessonSlot {
  id: string;
  /** Start time as written, for example 10:30. */
  time: string;
  /** Coach as written. */
  coach: string;
  /** Length in minutes. */
  minutes: number;
  /** Places left. Zero reads Full and disables the slot. */
  left: number;
  /** Price for the lesson. */
  price: number;
}

export interface RangeLessonRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Lesson slots on offer. */
  slots: RangeLessonSlot[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected slot id. */
  selected?: string;
  /** Initial selected slot id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the slot id when the choice changes. */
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
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A lesson slot row. A radio group of lesson slots with the time, coach, length and price, and the places left in words (3 places left, Only 1 place left, Full). Full slots are disabled and dashed. Selected in words with a mark, arrow keys move the choice among open slots. Slots are props, nothing is booked. */
const RangeLessonRow = React.forwardRef<HTMLDivElement, RangeLessonRowProps>(({ slots, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = slots.filter((s) => s.left > 0);
  const { cur, pick, onKey } = useRadio(open.map((s) => s.id), selected, defaultSelected, onSelectedChange);
  const ch = slots.find((s) => s.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Lesson slot" className="flex flex-col gap-2">
        {slots.map((s) => { const oi = open.findIndex((o) => o.id === s.id); const on = s.id === cur && s.left > 0; const full = s.left <= 0; return (
          <button key={s.id} type="button" role="radio" aria-checked={on} aria-disabled={full} disabled={full} data-id={s.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", full ? "border-dashed border-border" : on ? "border-primary" : "border-border")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{s.time}, {s.minutes} min</span><span className="block text-xs text-muted-foreground">With {s.coach}, {money(s.price, currency)}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{full ? "Full" : s.left === 1 ? "Only 1 place left" : `${s.left} places left`}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.time} with ${ch.coach}, ${ch.minutes} min` : "Pick a lesson slot"}</p>
    </div>
  );
});
RangeLessonRow.displayName = "RangeLessonRow";

export { RangeLessonRow };
