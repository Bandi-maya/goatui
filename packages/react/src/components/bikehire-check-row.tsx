"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BikehireCheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Checks on the bike. */
  checks: BikehireCheck[];
}

export interface BikehireCheck {
  id: string;
  /** Check as written. */
  label: string;
  /** Whether the check is recorded. */
  done: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A bike checks row. One line per check with a tick when recorded and a ring when not yet, and a line in words (2 of 3 checks recorded, or All 3 checks recorded). States are props from the kiosk, nothing is advised. */
const BikehireCheckRow = React.forwardRef<HTMLDivElement, BikehireCheckRowProps>(({ checks, className, ...props }, ref) => {
  const n = checks.filter((c) => c.done).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{checks.map((c) => (<li key={c.id} className={cn("inline-flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", c.done ? "border-foreground" : "border-dashed border-border")}>{c.done ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{`${c.label}, ${c.done ? "recorded" : "not recorded"}`}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === checks.length ? `All ${plural(checks.length, "check")} recorded` : `${n} of ${plural(checks.length, "check")} recorded`}</p>
    </div>
  );
});
BikehireCheckRow.displayName = "BikehireCheckRow";

export { BikehireCheckRow };
