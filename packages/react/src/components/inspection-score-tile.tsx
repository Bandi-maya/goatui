"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Meter, cardShell } from "../lib/mkt-utils";

export interface InspectionCategory {
  label: string;
  passed: number;
  total: number;
}

export interface InspectionScoreTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  categories: readonly InspectionCategory[];
}

const grade = (p: number) => (p >= 95 ? "Excellent" : p >= 85 ? "Good" : p >= 70 ? "Fair" : "Poor");

/** An inspection score from passed checks, with a grade word and a meter per category. */
const InspectionScoreTile = React.forwardRef<HTMLDivElement, InspectionScoreTileProps>(({ categories, className, ...props }, ref) => {
  const passed = categories.reduce((a, c) => a + c.passed, 0);
  const total = categories.reduce((a, c) => a + c.total, 0);
  const pct = total ? Math.round((passed / total) * 100) : 0;
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[320px]", className)} {...props}>
      <div role="status" aria-label={`Inspection score ${pct} percent, ${grade(pct)}, ${passed} of ${total} checks passed`} className="flex items-baseline gap-2">
        <span aria-hidden="true" className="text-4xl font-bold tabular-nums">{pct}</span><span aria-hidden="true" className="text-sm font-semibold text-muted-foreground">{grade(pct)} · {passed} of {total} checks</span>
      </div>
      <ul className="mt-3 space-y-2">
        {categories.map((c) => (
          <li key={c.label}><div className="flex justify-between text-xs"><span>{c.label}</span><span className="tabular-nums text-muted-foreground">{c.passed}/{c.total}</span></div><Meter value={c.passed} max={c.total} label={c.label} className="mt-1" /></li>
        ))}
      </ul>
    </div>
  );
});
InspectionScoreTile.displayName = "InspectionScoreTile";

export { InspectionScoreTile };
