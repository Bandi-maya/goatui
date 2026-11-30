"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HangarInstructor {
  id: string;
  /** Name as written. */
  name: string;
  /** Rating as written, for example Chief instructor. */
  rating: string;
  /** Next free lesson, as written. */
  nextFree: string;
  /** Hours the instructor has taught, as stated by the school. */
  taught: number;
  /** True when the instructor can take a lesson. */
  open: boolean;
}

export interface HangarInstructorRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Instructors on the school's list. */
  instructors: HangarInstructor[];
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

/** An instructor row. A radio group of instructors with rating, hours taught and the next free lesson in words, and Open, Booked out or Selected with a mark. Booked out instructors are disabled and dashed, arrow keys move among open ones. The list is a prop, nobody is assigned. */
const HangarInstructorRow = React.forwardRef<HTMLDivElement, HangarInstructorRowProps>(({ instructors, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = instructors.filter((i) => i.open);
  const { cur, pick, onKey } = useRadio(open.map((i) => i.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((i) => i.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Instructor" className="flex flex-col gap-2">
        {instructors.map((n) => { const oi = open.findIndex((o) => o.id === n.id); const on = n.id === cur && n.open; return (
          <button key={n.id} type="button" role="radio" aria-checked={on} aria-disabled={!n.open} disabled={!n.open} data-id={n.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(n.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !n.open && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{n.name}</span><span className="block text-xs text-muted-foreground">{n.rating}, {n.taught} h taught</span><span className="block text-xs text-foreground">{n.open ? `Next free ${n.nextFree}` : "No lessons free"}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!n.open ? "Booked out" : on ? "Selected" : "Open"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, next free ${ch.nextFree}` : "Pick an instructor"}</p>
    </div>
  );
});
HangarInstructorRow.displayName = "HangarInstructorRow";

export { HangarInstructorRow };
