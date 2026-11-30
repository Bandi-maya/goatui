"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FadeRebook {
  id: string;
  /** Weeks until the next visit. */
  weeks: number;
  /** Date as written, for example Thu 14 Nov. */
  date: string;
  /** True when the shop has a chair that day. */
  open: boolean;
}

export interface FadeRebookRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rebooking options on the shop's list. */
  options: FadeRebook[];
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

/** A rebook row. A radio group of intervals with the weeks and the date, and Open, Full or Selected in words with a mark. Full days are disabled and dashed, arrow keys move among open ones. Options are props from the shop's diary, nothing is booked. */
const FadeRebookRow = React.forwardRef<HTMLDivElement, FadeRebookRowProps>(({ options, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = options.filter((o) => o.open);
  const { cur, pick, onKey } = useRadio(open.map((o) => o.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((o) => o.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Rebook in" className="flex flex-col gap-2">
        {options.map((o) => { const oi = open.findIndex((x) => x.id === o.id); const on = o.id === cur && o.open; return (
          <button key={o.id} type="button" role="radio" aria-checked={on} aria-disabled={!o.open} disabled={!o.open} data-id={o.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(o.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !o.open && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">In {plural(o.weeks, "week")}</span><span className="block text-xs text-muted-foreground">{o.date}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!o.open ? "Full" : on ? "Selected" : "Open"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `Rebook in ${plural(ch.weeks, "week")}, ${ch.date}` : "Pick a date"}</p>
    </div>
  );
});
FadeRebookRow.displayName = "FadeRebookRow";

export { FadeRebookRow };
