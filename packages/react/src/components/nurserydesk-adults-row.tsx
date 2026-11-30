"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface NurserydeskAdultsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Adults on the pickup list. */
  adults: NurserydeskItem[];
}

export interface NurserydeskItem {
  id: string;
  /** Adult as written. */
  label: string;
  /** Whether the adult is checked at the desk. */
  checked: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A pickup list row. One line for each adult on the list with a tick when checked at the desk and a ring when not yet, and a line in words (2 of 3 adults checked, or All 3 adults checked). States are props from the desk, nothing is advised. */
const NurserydeskAdultsRow = React.forwardRef<HTMLDivElement, NurserydeskAdultsRowProps>(({ adults, className, ...props }, ref) => {
  const n = adults.filter((c) => c.checked).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{adults.map((c) => (<li key={c.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", c.checked ? "border-foreground" : "border-dashed border-border")}><span>{c.label}</span><span className="inline-flex items-center gap-1">{c.checked ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{c.checked ? "checked" : "not yet"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === adults.length ? `All ${plural(adults.length, "adult")} checked` : `${n} of ${plural(adults.length, "adult")} checked`}</p>
    </div>
  );
});
NurserydeskAdultsRow.displayName = "NurserydeskAdultsRow";

export { NurserydeskAdultsRow };
