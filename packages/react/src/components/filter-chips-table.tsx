"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface FilterChipsRow {
  id: string;
  cells: string[];
  /** Filter category the row belongs to. */
  type: string;
}

export interface FilterChipsTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  columns?: string[];
  rows?: FilterChipsRow[];
  filters?: string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (filter: string) => void;
}

const DEMO_COLUMNS = ["ID", "Title", "Type", "Priority"];
const DEMO_ROWS: FilterChipsRow[] = [
  { id: "GOAT-81", cells: ["Focus ring clipped in Safari", "Bug", "High"], type: "Bug" },
  { id: "GOAT-82", cells: ["Add golden-ratio scale to docs", "Docs", "Low"], type: "Docs" },
  { id: "GOAT-83", cells: ["Spring overshoot on toggle", "Feature", "Med"], type: "Feature" },
  { id: "GOAT-84", cells: ["Row hover flickers on Windows", "Bug", "Med"], type: "Bug" },
  { id: "GOAT-85", cells: ["Kanban drag preview", "Feature", "High"], type: "Feature" },
  { id: "GOAT-86", cells: ["Document pricing toggle", "Docs", "Low"], type: "Docs" },
];
const DEMO_FILTERS = ["All", "Bug", "Feature", "Docs"];

/** Chip toolbar filtering table rows by category. */
const FilterChipsTable = React.forwardRef<HTMLDivElement, FilterChipsTableProps>(
  ({ columns = DEMO_COLUMNS, rows = DEMO_ROWS, filters = DEMO_FILTERS, value, defaultValue = "All", onValueChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue);
    const filter = value ?? inner;
    const setFilter = (f: string) => {
      if (value === undefined) setInner(f);
      onValueChange?.(f);
    };
    const visible = rows.filter((r) => filter === "All" || r.type === filter);
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <div role="group" aria-label="Filter rows" className="mb-2 flex flex-wrap gap-1.5">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "min-h-[36px] rounded-full border px-3 text-[12px] font-semibold transition-colors",
                filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground",
                FOCUS_RING
              )}
            >
              {f}
            </button>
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
              {visible.map((r) => (
                <tr key={r.id} className="transition-colors hover:bg-muted/40">
                  <td className="px-3 py-2.5 tabular-nums"><strong className="font-semibold text-foreground">{r.id}</strong></td>
                  {r.cells.map((c, i) => (
                    <td key={i} className="px-3 py-2.5 text-foreground">
                      {i === 1 ? (
                        <span className="rounded-full border border-border bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">{c}</span>
                      ) : (
                        c
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
);
FilterChipsTable.displayName = "FilterChipsTable";

export { FilterChipsTable };
