"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlayDose {
  id: string;
  /** Time as written. */
  time: string;
  /** Medicine as written by the parent's form. */
  name: string;
  /** True once staff have recorded it as given. */
  given: boolean;
  /** Who gave it, as written. */
  givenBy?: string;
}

export interface PlayDoseRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Doses on the parent's form for today. */
  doses: PlayDose[];
}

/** A medicine record row. Each dose on the parent's form with the time and name, and Given with a tick and who gave it, or Due with an empty box. A line counts them (1 of 2 doses given). The form and the records are props, nothing is advised, timed or dosed here. */
const PlayDoseRow = React.forwardRef<HTMLDivElement, PlayDoseRowProps>(({ doses, className, ...props }, ref) => {
  const n = doses.filter((d) => d.given).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {doses.map((d) => (
          <li key={d.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", d.given ? "border-border" : "border-dashed border-border")}>
            <span className="flex min-w-0 items-center gap-2">{d.given ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <span aria-hidden className="block h-3 w-3 shrink-0 rounded-md border-2 border-foreground" />}<span className="min-w-0"><span className="block text-sm font-semibold">{d.time}, {d.name}</span></span></span>
            <span className="shrink-0 font-semibold">{d.given ? `Given${d.givenBy ? ` by ${d.givenBy}` : ""}` : "Due"}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {doses.length} doses given</p>
    </div>
  );
});
PlayDoseRow.displayName = "PlayDoseRow";

export { PlayDoseRow };
