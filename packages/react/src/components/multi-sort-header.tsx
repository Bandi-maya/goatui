"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface SortHeaderColumn {
  id: string;
  label: React.ReactNode;
  sortable?: boolean;
  align?: "start" | "end";
}

export interface SortState {
  id: string;
  dir: "asc" | "desc";
}

export interface MultiSortHeaderProps extends Omit<React.HTMLAttributes<HTMLTableSectionElement>, "onChange"> {
  columns: SortHeaderColumn[];
  sort: SortState[];
  onSortChange: (sort: SortState[]) => void;
  /** Most columns sorted at once. */
  maxSorts?: number;
}

/** Table head with sortable columns. A click cycles asc, desc, off for that column alone. Shift-click adds it as another sort key, and a badge shows the key order. */
const MultiSortHeader = React.forwardRef<HTMLTableSectionElement, MultiSortHeaderProps>(
  ({ columns, sort, onSortChange, maxSorts = 3, className, ...props }, ref) => {
    const click = (id: string, add: boolean) => {
      const cur = sort.find((s) => s.id === id);
      const next: SortState | undefined = !cur ? { id, dir: "asc" } : cur.dir === "asc" ? { id, dir: "desc" } : undefined;
      if (add) {
        const rest = sort.filter((s) => s.id !== id);
        const list = next ? (cur ? sort.map((s) => (s.id === id ? next : s)) : [...rest, next]) : rest;
        onSortChange(list.slice(0, maxSorts));
      } else {
        onSortChange(next ? [next] : []);
      }
    };
    return (
      <thead ref={ref} className={cn("bg-muted", className)} {...props}>
        <tr className="border-b border-border">
          {columns.map((c) => {
            const idx = sort.findIndex((s) => s.id === c.id);
            const s = idx >= 0 ? sort[idx] : undefined;
            const ariaSort = s ? (s.dir === "asc" ? "ascending" : "descending") : c.sortable ? "none" : undefined;
            return (
              <th key={c.id} scope="col" aria-sort={ariaSort} className={cn("px-3 py-2 text-xs font-medium text-muted-foreground", c.align === "end" ? "text-right" : "text-left")}>
                {c.sortable ? (
                  <button type="button" onClick={(e) => click(c.id, e.shiftKey)} className={cn("inline-flex items-center gap-1.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", s && "text-foreground")}>
                    {c.label}
                    <span aria-hidden>{s ? (s.dir === "asc" ? "▲" : "▼") : "↕"}</span>
                    {s && sort.length > 1 ? <span data-badge className="grid size-4 place-items-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">{idx + 1}</span> : null}
                  </button>
                ) : c.label}
              </th>
            );
          })}
        </tr>
      </thead>
    );
  }
);
MultiSortHeader.displayName = "MultiSortHeader";
export { MultiSortHeader };
