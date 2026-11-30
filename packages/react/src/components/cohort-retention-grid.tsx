"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface CohortRow {
  label: string;
  size: number;
  /** Retention percent per period, starting at period 0. Missing future periods are left out. */
  retention: number[];
}
export interface CohortRetentionGridProps extends Omit<LoaderBaseProps, "children" | "onSelect"> {
  cohorts: CohortRow[];
  /** Period header prefix. */
  periodLabel?: string;
  onSelect?: (cohort: string, period: number, value: number) => void;
}

/** Cohort table: rows are signup cohorts, columns are periods, cell opacity follows retention. */
export const CohortRetentionGrid = React.forwardRef<HTMLDivElement, CohortRetentionGridProps>(({ cohorts, periodLabel = "M", onSelect, className, label = "Cohort retention", ...props }, ref) => {
  const cols = Math.max(0, ...cohorts.map((c) => c.retention.length));
  return (
    <div ref={ref} className={cn("box-border w-full max-w-full overflow-x-auto", className)} {...props}>
      <table aria-label={label} className="w-full border-separate border-spacing-1 text-xs">
        <thead>
          <tr>
            <th scope="col" className="px-1 text-left font-medium text-muted-foreground">Cohort</th>
            {Array.from({ length: cols }, (_, i) => (<th key={i} scope="col" className="px-1 text-center font-medium tabular-nums text-muted-foreground">{periodLabel}{i}</th>))}
          </tr>
        </thead>
        <tbody>
          {cohorts.map((c) => (
            <tr key={c.label}>
              <th scope="row" className="whitespace-nowrap px-1 text-left font-medium text-foreground">{c.label}<span className="ml-1 font-normal tabular-nums text-muted-foreground">{c.size.toLocaleString("en-US")}</span></th>
              {Array.from({ length: cols }, (_, i) => {
                const v = c.retention[i];
                if (v === undefined) return <td key={i} />;
                return (
                  <td key={i} className="p-0">
                    <button type="button" aria-label={`${c.label}, ${periodLabel}${i}: ${v}%`} onClick={() => onSelect?.(c.label, i, v)} className="relative box-border grid h-8 w-full min-w-9 appearance-none place-items-center overflow-hidden rounded-md border-0 bg-muted p-0 font-medium tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <span aria-hidden="true" className="absolute inset-0 bg-primary" style={{ opacity: 0.12 + 0.88 * Math.max(0, Math.min(1, v / 100)) }} />
                      <span aria-hidden="true" className={cn("relative", v >= 55 ? "text-primary-foreground" : "text-foreground")}>{Math.round(v)}</span>
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
CohortRetentionGrid.displayName = "CohortRetentionGrid";
