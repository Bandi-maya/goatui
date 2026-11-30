"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WideScrollTableProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: string[];
  /** First cell of each row is the sticky row label. */
  rows?: string[][];
  /** Accessible label for the scroll region. */
  regionLabel?: string;
}

const DEMO_COLUMNS = ["Revenue", "Users", "Copies", "Rating", "Issues", "PRs", "Deploys", "Latency"];
const DEMO_ROWS = ["v0.6", "v0.7", "v0.8", "v0.9"].map((v, i) => ({
  v,
  cells: [`₹${(0.9 + i * 0.3).toFixed(1)}L`, `${(2.1 + i * 0.4).toFixed(1)}k`, `${9 + i * 3}k`, (4.5 + i * 0.1).toFixed(1), `${24 - i * 4}`, `${12 + i * 3}`, `${30 + i * 8}`, `${140 - i * 18}ms`],
}));

const DEMO_ROW_ARRAYS = DEMO_ROWS.map((r) => [r.v, ...r.cells]);

/** Wide metrics table with a sticky first column over horizontal scroll. */
const WideScrollTable = React.forwardRef<HTMLDivElement, WideScrollTableProps>(
  ({ columns = DEMO_COLUMNS, rows = DEMO_ROW_ARRAYS, regionLabel = "Metrics, scroll horizontally", className, ...props }, ref) => (
    <div ref={ref} className={cn("w-full overflow-hidden rounded-xl border border-border bg-card", className)} {...props}>
      <div tabIndex={0} role="region" aria-label={regionLabel} className="overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <table className="w-full border-collapse text-left text-[12px]">
          <thead>
            <tr className="border-b border-border text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              <th className="sticky left-0 z-10 bg-card px-3 py-2">Release</th>
              {columns.map((c) => (
                <th key={c} className="whitespace-nowrap px-3 py-2">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((r) => (
              <tr key={r[0]} className="transition-colors hover:bg-muted/40">
                <td className="sticky left-0 z-10 bg-card px-3 py-2.5 font-semibold text-foreground">{r[0]}</td>
                {r.slice(1).map((c, i) => (
                  <td key={i} className="whitespace-nowrap px-3 py-2.5 tabular-nums text-foreground">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
);
WideScrollTable.displayName = "WideScrollTable";

export { WideScrollTable };
