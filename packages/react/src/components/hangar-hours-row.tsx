"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HangarHours {
  id: string;
  /** Category as written, for example Solo. */
  label: string;
  /** Hours logged. */
  logged: number;
  /** Hours the school asks for, from the school. */
  required?: number;
}

export interface HangarHoursRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Logbook categories. */
  categories: HangarHours[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const h1 = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));

/** A logbook hours row. Each category with a meter of hours logged against the hours the school asks for, the figures in words (12.5 of 40 h) and Met with a tick once the logged hours reach the figure. A line counts the met categories (2 of 3 met). Hours and requirements are props, nothing is advised or signed off. */
const HangarHoursRow = React.forwardRef<HTMLDivElement, HangarHoursRowProps>(({ categories, className, ...props }, ref) => {
  const asked = categories.filter((c) => c.required !== undefined);
  const met = asked.filter((c) => c.logged >= (c.required ?? 0)).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {categories.map((c) => { const ok = c.required !== undefined && c.logged >= c.required; return (
          <li key={c.id}>
            <div className="flex items-center justify-between gap-2 text-xs text-foreground"><span className="font-semibold">{c.label}</span><span className="inline-flex items-center gap-1">{ok && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{c.required === undefined ? `${h1(c.logged)} h` : `${h1(c.logged)} of ${h1(c.required)} h`}{ok ? ", Met" : ""}</span></div>
            {c.required !== undefined && <div aria-hidden className="mt-1 h-2 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${c.required > 0 ? Math.min(100, (c.logged / c.required) * 100) : 0}%` }} /></div>}
          </li>); })}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{asked.length === 0 ? "No requirements listed" : `${met} of ${plural(asked.length, "requirement")} met`}</p>
    </div>
  );
});
HangarHoursRow.displayName = "HangarHoursRow";

export { HangarHoursRow };
