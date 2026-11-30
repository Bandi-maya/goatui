"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StatusChip, toneForStatus } from "../lib/table-shared";
import { FOCUS_RING } from "./check-box";

export interface FloatingCardRow {
  id?: string | number;
  name: string;
  sub?: string;
  cells: string[];
  status?: string;
}

export interface FloatingCardRowsTableProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: string[];
  rows?: FloatingCardRow[];
  onRowSelect?: (row: FloatingCardRow) => void;
}

const DEMO_COLUMNS = ["Member", "Role", "Team", "Status"];
const DEMO_ROWS: FloatingCardRow[] = [
  { id: 1, name: "Asha Verma", sub: "asha@goatui.dev", cells: ["Design Lead", "Studio"], status: "Active" },
  { id: 2, name: "Rohan Iyer", sub: "rohan@goatui.dev", cells: ["Engineer", "Platform"], status: "Active" },
  { id: 3, name: "Meera Nair", sub: "meera@goatui.dev", cells: ["PM", "Core"], status: "Away" },
  { id: 4, name: "Dev Kulkarni", sub: "dev@goatui.dev", cells: ["Engineer", "Infra"], status: "Active" },
  { id: 5, name: "Sana Sheikh", sub: "sana@goatui.dev", cells: ["Data", "Core"], status: "Offline" },
];

/** Rows rendered as floating cards that lift on hover and focus. */
const FloatingCardRowsTable = React.forwardRef<HTMLDivElement, FloatingCardRowsTableProps>(
  ({ columns = DEMO_COLUMNS, rows = DEMO_ROWS, onRowSelect, className, ...props }, ref) => (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <div role="row" className="mb-1.5 grid grid-cols-4 gap-3 px-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
        {columns.map((c) => (
          <span key={c} role="columnheader">{c}</span>
        ))}
      </div>
      <div role="table" aria-label="Rows" className="grid gap-2">
        {rows.map((row) => (
          <div
            key={row.id ?? row.name}
            role="row"
            tabIndex={0}
            onClick={() => onRowSelect?.(row)}
            onKeyDown={(e) => e.key === "Enter" && onRowSelect?.(row)}
            className={cn(
              "grid cursor-pointer grid-cols-4 items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5 shadow-sm transition-[box-shadow,transform,border-color] duration-150 hover:-translate-y-0.5 hover:shadow-md",
              FOCUS_RING
            )}
          >
            <div>
              <div className="text-[13px] font-semibold text-foreground">{row.name}</div>
              {row.sub && <div className="text-[11px] text-muted-foreground">{row.sub}</div>}
            </div>
            {row.cells.map((c, i) => (
              <span key={i} className="text-[13px] text-foreground">{c}</span>
            ))}
            {row.status && <span><StatusChip tone={toneForStatus(row.status)}>{row.status}</StatusChip></span>}
          </div>
        ))}
      </div>
    </div>
  )
);
FloatingCardRowsTable.displayName = "FloatingCardRowsTable";

export { FloatingCardRowsTable };
