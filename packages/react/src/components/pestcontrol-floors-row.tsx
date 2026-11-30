"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PestcontrolFloorsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Floors of the site, top floor first. */
  floors: PestcontrolFloor[];
}

export interface PestcontrolFloor {
  id: string;
  /** Floor as written. */
  label: string;
  /** True when the floor is done. */
  done: boolean;
}

/** A site floors row. A stacked block for each floor with its name, solid with a tick when done and an outline with the word waiting when not, and a line in words (Floors 3 of 5 done). States are props from the desk, nothing is advised. */
const PestcontrolFloorsRow = React.forwardRef<HTMLDivElement, PestcontrolFloorsRowProps>(({ floors, className, ...props }, ref) => {
  const n = floors.filter((f) => f.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex w-44 flex-col gap-1">{floors.map((f) => (<li key={f.id} className={cn("flex items-center justify-between rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold", f.done ? "bg-foreground text-background" : "bg-card text-foreground")}><span>{f.label}</span><span className="flex items-center gap-1 font-semibold">{f.done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{f.done ? "done" : "waiting"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{floors.length === 0 ? "Floors none listed" : `Floors ${n} of ${floors.length} done`}</p>
    </div>
  );
});
PestcontrolFloorsRow.displayName = "PestcontrolFloorsRow";

export { PestcontrolFloorsRow };
