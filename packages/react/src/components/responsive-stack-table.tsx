"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StatusChip, toneForStatus } from "../lib/table-shared";

export interface ResponsiveStackRow {
  id?: string | number;
  /** Cell text per column; a value wrapped as {status} renders a chip. */
  cells: (string | { status: string })[];
  /** Strong first cell. */
  name: string;
}

export interface ResponsiveStackTableProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: string[];
  rows?: ResponsiveStackRow[];
}

const DEMO_COLUMNS = ["Name", "Role", "Team", "Status", "Salary"];
const DEMO_ROWS: ResponsiveStackRow[] = [
  { id: 1, name: "Asha Verma", cells: ["Design Lead", "Studio", { status: "Active" }, "₹1,28,000"] },
  { id: 2, name: "Rohan Iyer", cells: ["Engineer", "Platform", { status: "Active" }, "₹1,42,500"] },
  { id: 3, name: "Meera Nair", cells: ["PM", "Core", { status: "Away" }, "₹1,51,000"] },
  { id: 4, name: "Dev Kulkarni", cells: ["Engineer", "Infra", { status: "Active" }, "₹1,18,000"] },
  { id: 5, name: "Sana Sheikh", cells: ["Data", "Core", { status: "Offline" }, "₹1,36,000"] },
];

/** Table that collapses into stacked labelled cards below the sm breakpoint. */
const ResponsiveStackTable = React.forwardRef<HTMLDivElement, ResponsiveStackTableProps>(
  ({ columns = DEMO_COLUMNS, rows = DEMO_ROWS, className, ...props }, ref) => {
    const renderCell = (c: string | { status: string }) =>
      typeof c === "string" ? <span className="text-foreground">{c}</span> : <StatusChip tone={toneForStatus(c.status)}>{c.status}</StatusChip>;
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <div className="hidden overflow-x-auto rounded-xl border border-border bg-card sm:block">
          <table className="w-full border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                {columns.map((c, i) => (
                  <th key={c} className={cn("px-3 py-2.5", i === columns.length - 1 && "text-right")}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((r) => (
                <tr key={r.id ?? r.name} className="transition-colors hover:bg-muted/40">
                  <td className="px-3 py-2.5"><strong className="font-semibold text-foreground">{r.name}</strong></td>
                  {r.cells.map((c, i) => (
                    <td key={i} className={cn("px-3 py-2.5", i === r.cells.length - 1 && "text-right tabular-nums")}>{renderCell(c)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-2 sm:hidden">
          {rows.map((r) => (
            <div key={r.id ?? r.name} className="rounded-xl border border-border bg-card p-3">
              <strong className="text-[13px] font-semibold text-foreground">{r.name}</strong>
              <dl className="mt-1.5 grid gap-1">
                {r.cells.map((c, i) => (
                  <div key={i} className="flex items-center justify-between gap-2 text-[12px]">
                    <dt className="text-muted-foreground">{columns[i + 1]}</dt>
                    <dd className="tabular-nums">{renderCell(c)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    );
  }
);
ResponsiveStackTable.displayName = "ResponsiveStackTable";

export { ResponsiveStackTable };
