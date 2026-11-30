"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrienteerStartsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Start list in slot order. */
  starts: OrienteerStart[];
}

export interface OrienteerStart {
  id: string;
  /** Runner as written. */
  label: string;
  /** Start slot as written, such as 10:08. */
  slot: string;
  /** Whether the runner is called. */
  called: boolean;
}

/** A start list row. One line for each runner with the slot time chip, the name and the word called with a tick or waiting with a ring, and a line in words (Starts 2 of 4 called, next Ben at 10:08, or Starts all 4 called). Slots are props from the tent, nothing is advised. */
const OrienteerStartsRow = React.forwardRef<HTMLDivElement, OrienteerStartsRowProps>(({ starts, className, ...props }, ref) => {
  const n = starts.filter((s) => s.called).length;
  const next = starts.find((s) => !s.called);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{starts.map((s) => (<li key={s.id} className={cn("flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", s.called ? "border-foreground" : "border-dashed border-border")}><span className="rounded-md bg-foreground px-1.5 text-xs font-bold tabular-nums text-card">{s.slot}</span><span className="flex-1">{s.label}</span><span className="inline-flex items-center gap-1">{s.called ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{s.called ? "called" : "waiting"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{next ? `Starts ${n} of ${starts.length} called, next ${next.label} at ${next.slot}` : `Starts all ${starts.length} called`}</p>
    </div>
  );
});
OrienteerStartsRow.displayName = "OrienteerStartsRow";

export { OrienteerStartsRow };
