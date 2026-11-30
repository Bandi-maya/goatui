"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type IncidentState = "investigating" | "identified" | "monitoring" | "resolved";
export interface IncidentUpdate { state: IncidentState; time: string; text: string }
export interface IncidentUpdateRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  name: string;
  state: IncidentState;
  started: string;
  affected?: string[];
  /** Newest first. */
  updates?: IncidentUpdate[];
}

const tone: Record<IncidentState, string> = { investigating: "bg-red-500", identified: "bg-orange-500", monitoring: "bg-amber-400", resolved: "bg-emerald-500" };
const word: Record<IncidentState, string> = { investigating: "Investigating", identified: "Identified", monitoring: "Monitoring", resolved: "Resolved" };

/** A status page incident. The header shows state, start time and affected parts, and it expands to a timeline of updates. */
const IncidentUpdateRow = React.forwardRef<HTMLElement, IncidentUpdateRowProps>(({ name, state, started, affected = [], updates = [], className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  return (
    <article ref={ref} className={cn("w-[34rem] max-w-full rounded-2xl border border-border bg-card", className)} {...props}>
      <button type="button" aria-expanded={open} aria-controls={id} disabled={!updates.length} onClick={() => setOpen(!open)} className="flex min-h-14 w-full min-w-0 items-start gap-3 rounded-2xl px-4 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <span aria-hidden className={cn("mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full", tone[state])} />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-foreground">{name}</span>
          <span className="block text-xs text-muted-foreground">{word[state]} · started {started}</span>
          {affected.length > 0 && <span className="mt-1.5 flex flex-wrap gap-1">{affected.map((a) => <span key={a} className="rounded-full bg-muted px-2 py-0.5 text-xs text-foreground">{a}</span>)}</span>}
        </span>
        {updates.length > 0 && <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("mt-1 shrink-0 text-muted-foreground transition-transform duration-200", open && "rotate-180")}><path d="M4 6l4 4 4-4" /></svg>}
      </button>
      {open && (
        <ol id={id} className="m-0 list-none space-y-3 border-t border-border p-4 pl-5">
          {updates.map((u, n) => <li key={n} className="flex gap-3 text-sm"><span aria-hidden className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", tone[u.state])} /><span className="min-w-0"><span className="font-medium text-foreground">{word[u.state]}</span><span className="text-xs text-muted-foreground"> · {u.time}</span><span className="mt-0.5 block text-muted-foreground">{u.text}</span></span></li>)}
        </ol>
      )}
    </article>
  );
});
IncidentUpdateRow.displayName = "IncidentUpdateRow";
export { IncidentUpdateRow };
