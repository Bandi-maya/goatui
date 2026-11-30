"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DoorcallDoorsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Doors on the job. */
  doors: DoorcallDoor[];
}

export interface DoorcallDoor {
  id: string;
  /** Door as written. */
  label: string;
  /** Whether the door is open. */
  open: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A job doors row. One line per door with a tick when it is open and a ring when it is not yet, and a line in words (2 of 3 doors open, or All 3 doors open). States are props from the desk, nothing is advised. */
const DoorcallDoorsRow = React.forwardRef<HTMLDivElement, DoorcallDoorsRowProps>(({ doors, className, ...props }, ref) => {
  const n = doors.filter((d) => d.open).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{doors.map((d) => (<li key={d.id} className={cn("inline-flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", d.open ? "border-foreground" : "border-dashed border-border")}>{d.open ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{`${d.label}, ${d.open ? "open" : "not open"}`}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === doors.length ? `All ${plural(doors.length, "door")} open` : `${n} of ${plural(doors.length, "door")} open`}</p>
    </div>
  );
});
DoorcallDoorsRow.displayName = "DoorcallDoorsRow";

export { DoorcallDoorsRow };
