"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeaconAgeRule {
  id: string;
  /** Part of the visit as written, for example Tower climb. */
  part: string;
  /** Minimum age the site states. */
  minAge: number;
}

export interface BeaconAgeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Parts of the visit with the site's stated minimum ages. */
  rules: BeaconAgeRule[];
  /** Age of the visitor in years. */
  age: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A minimum ages row. Each part of the visit with the stated minimum age and the result for the visitor's age in words (Meets the minimum of 8, or Below the minimum of 8) with a tick or a dashed outline and a cross. A line counts the open parts (2 of 3 parts open at age 6). Ages come from the site as props, nothing is advised. */
const BeaconAgeRow = React.forwardRef<HTMLDivElement, BeaconAgeRowProps>(({ rules, age, className, ...props }, ref) => {
  const n = rules.filter((r) => age >= r.minAge).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">
        {rules.map((r) => { const ok = age >= r.minAge; return (
          <li key={r.id} className={cn("flex items-center justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs text-foreground", ok ? "border-border" : "border-dashed border-border text-muted-foreground")}><span className="text-sm font-semibold">{r.part}</span><span className="inline-flex items-center gap-1 font-semibold">{ok ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{ok ? `Meets the minimum of ${r.minAge}` : `Below the minimum of ${r.minAge}`}</span></li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n} of {plural(rules.length, "part")} open at age {age}</p>
    </div>
  );
});
BeaconAgeRow.displayName = "BeaconAgeRow";

export { BeaconAgeRow };
