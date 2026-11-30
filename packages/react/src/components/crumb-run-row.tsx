"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CrumbStopState = "done" | "next" | "later";

export interface CrumbStop {
  id: string;
  /** Stop as written, for example Corner Cafe. */
  name: string;
  /** Arrival time as written. */
  eta: string;
  /** Done, next or later. */
  state: CrumbStopState;
}

export interface CrumbRunRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stops of the van run in order. */
  stops: CrumbStop[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A delivery run row. The van stops in order as a list with a tick when done, a primary outline for the next one and a dashed outline for the rest, each with its time, and a line in words (2 of 5 stops done, next Corner Cafe 07:20). States and times are props from the driver's sheet, nothing is routed. */
const CrumbRunRow = React.forwardRef<HTMLDivElement, CrumbRunRowProps>(({ stops, className, ...props }, ref) => {
  const done = stops.filter((s) => s.state === "done").length;
  const next = stops.find((s) => s.state === "next");
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol className="flex flex-col gap-1">
        {stops.map((s) => (
          <li key={s.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", s.state === "next" ? "border-primary" : s.state === "done" ? "border-border" : "border-dashed border-border text-muted-foreground")}><span className="inline-flex items-center gap-1">{s.state === "done" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}<span className={cn("text-sm", s.state === "next" ? "font-semibold" : "font-semibold")}>{s.name}</span><span className="sr-only">{s.state === "done" ? ", done" : s.state === "next" ? ", next" : ", later"}</span></span><span className="font-semibold">{s.eta}</span></li>
        ))}
      </ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{done} of {plural(stops.length, "stop")} done{next ? `, next ${next.name} ${next.eta}` : ""}</p>
    </div>
  );
});
CrumbRunRow.displayName = "CrumbRunRow";

export { CrumbRunRow };
