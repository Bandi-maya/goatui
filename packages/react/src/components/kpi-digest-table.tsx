"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronUpIcon, ChevronDownIcon } from "../lib/table-shared";

export interface KpiStat {
  label: string;
  value: string;
  delta: string;
  up: boolean;
}

export interface KpiDigestTableProps extends React.HTMLAttributes<HTMLDivElement> {
  kpis?: KpiStat[];
  columns?: string[];
  /** Detail rows, one array of cell strings per row, first cell is the row label. */
  rows?: string[][];
}

const DEMO_KPIS: KpiStat[] = [
  { label: "MRR", value: "₹1.84L", delta: "+9.2%", up: true },
  { label: "Active users", value: "3,412", delta: "+4.0%", up: true },
  { label: "Copies", value: "18.9k", delta: "+21%", up: true },
  { label: "Refunds", value: "0.4%", delta: "-0.1%", up: false },
];
const DEMO_COLUMNS = ["Week", "MRR", "Users", "Copies"];
const DEMO_ROWS = [
  ["W47", "₹1.81L", "3,290", "18,204"],
  ["W46", "₹1.69L", "3,112", "15,980"],
  ["W45", "₹1.55L", "2,940", "14,311"],
];

/** KPI strip on top of a detail table. */
const KpiDigestTable = React.forwardRef<HTMLDivElement, KpiDigestTableProps>(
  ({ kpis = DEMO_KPIS, columns = DEMO_COLUMNS, rows = DEMO_ROWS, className, ...props }, ref) => (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-border bg-card p-3">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{k.label}</h4>
            <span className="mt-1 block text-lg font-bold tabular-nums text-foreground">{k.value}</span>
            <span className={cn("mt-0.5 flex items-center gap-0.5 text-[11px] font-semibold tabular-nums", k.up ? "text-success" : "text-destructive")}>
              {k.up ? <ChevronUpIcon size={11} /> : <ChevronDownIcon size={11} />}
              {k.delta}
            </span>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              {columns.map((c) => (
                <th key={c} className="px-3 py-2.5">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((w) => (
              <tr key={w[0]} className="transition-colors hover:bg-muted/40">
                {w.map((c, i) => (
                  <td key={i} className={cn("px-3 py-2.5", i ? "tabular-nums text-foreground" : "font-semibold text-foreground")}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
);
KpiDigestTable.displayName = "KpiDigestTable";

export { KpiDigestTable };
