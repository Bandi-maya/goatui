"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BarreRosterRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Dancers booked into the class. */
  people: BarrePerson[];
  /** Controlled ids of the dancers who are here. */
  here?: string[];
  /** Initial ids here when uncontrolled. */
  defaultHere?: string[];
  /** Called with the ids here when one changes. */
  onHereChange?: (ids: string[]) => void;
}

export interface BarrePerson {
  id: string;
  /** Name as written. */
  name: string;
}

/** A class roster row. Each booked dancer is a checkbox button with Here or Not yet in words and a tick when here, and a line that counts them (6 of 9 here, All 9 here, Nobody here yet). Controlled or uncontrolled. Names come from the desk, nothing is judged. */
const BarreRosterRow = React.forwardRef<HTMLDivElement, BarreRosterRowProps>(({ people, here, defaultHere, onHereChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultHere ?? []);
  const cur = here ?? inner;
  const flip = (id: string) => { const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; if (here === undefined) setInner(next); onHereChange?.(next); };
  const n = people.filter((p) => cur.includes(p.id)).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="group" aria-label="Class roster" className="flex flex-col gap-2">
        {people.map((p) => { const on = cur.includes(p.id); return (
          <button key={p.id} type="button" role="checkbox" aria-checked={on} onClick={() => flip(p.id)} className={cn("flex min-h-10 w-full items-center justify-between gap-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-dashed border-border")}>
            <span className="text-sm font-semibold text-foreground">{p.name}</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{on ? "Here" : "Not yet"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{n === 0 ? "Nobody here yet" : n === people.length ? `All ${people.length} here` : `${n} of ${people.length} here`}</p>
    </div>
  );
});
BarreRosterRow.displayName = "BarreRosterRow";

export { BarreRosterRow };
