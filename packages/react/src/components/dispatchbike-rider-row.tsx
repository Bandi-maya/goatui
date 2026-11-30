"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DispatchbikeRiderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Riders on the desk. */
  riders: DispatchbikeRider[];
  /** Controlled rider id. */
  selected?: string;
  /** Initial rider id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the id when the choice changes. */
  onSelectedChange?: (id: string) => void;
}

export interface DispatchbikeRider {
  id: string;
  /** Rider as written. */
  name: string;
  /** State right now. */
  state: "free" | "busy" | "off";
  /** Jobs done this shift. */
  jobs: number;
}
const STATE = { free: "Free", busy: "On a job", off: "Off shift" } as const;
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

/** A rider picker row. A radio group of riders, each with the state in words (Free, On a job, Off shift) and the jobs done, a tick when selected, arrow keys move among them. A line gives the choice or Pick a rider. Riders are props from the desk, nothing is assigned. */
const DispatchbikeRiderRow = React.forwardRef<HTMLDivElement, DispatchbikeRiderRowProps>(({ riders, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(riders.map((r) => r.id), selected, defaultSelected, onSelectedChange);
  const ch = riders.find((r) => r.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Rider" className="flex flex-col gap-2">
        {riders.map((r, i) => { const on = r.id === cur; return (
          <button key={r.id} type="button" role="radio" aria-checked={on} data-id={r.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(r.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border", r.state === "off" && "border-dashed")}>
            <span><span className="block text-sm font-semibold text-foreground">{r.name}</span><span className="block text-xs text-muted-foreground">{`${STATE[r.state]}, ${r.jobs} ${r.jobs === 1 ? "job" : "jobs"}`}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{on ? "Chosen" : ""}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}, ${STATE[ch.state].toLowerCase()}, ${ch.jobs} ${ch.jobs === 1 ? "job" : "jobs"}` : "Pick a rider"}</p>
    </div>
  );
});
DispatchbikeRiderRow.displayName = "DispatchbikeRiderRow";

export { DispatchbikeRiderRow };
