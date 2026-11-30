"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDownIcon } from "../lib/table-shared";
import { FOCUS_RING } from "./check-box";

export interface GlideSortColumn {
  key: string;
  label: string;
  numeric?: boolean;
  /** Score-style cells at or above this value get success styling. */
  highlightAt?: number;
}

export interface SortableGlideTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  columns?: GlideSortColumn[];
  rows?: Record<string, string | number>[];
  /** Caption under the table; omit to hide. */
  caption?: string;
}

const DEMO_COLUMNS: GlideSortColumn[] = [
  { key: "name", label: "Name" },
  { key: "team", label: "Team" },
  { key: "projects", label: "Projects", numeric: true },
  { key: "score", label: "Score", numeric: true, highlightAt: 90 },
];
const DEMO_ROWS: Record<string, string | number>[] = [
  { name: "Asha Verma", team: "Studio", projects: 14, score: 96 },
  { name: "Rohan Iyer", team: "Platform", projects: 11, score: 91 },
  { name: "Meera Nair", team: "Core", projects: 9, score: 88 },
  { name: "Dev Kulkarni", team: "Infra", projects: 12, score: 84 },
  { name: "Sana Sheikh", team: "Core", projects: 7, score: 82 },
];

/** Sortable table whose rows glide to their new position (layout spring). Migration of gallery TableV26. */
const SortableGlideTable = React.forwardRef<HTMLDivElement, SortableGlideTableProps>(
  ({ columns = DEMO_COLUMNS, rows = DEMO_ROWS, caption = "Click a header to sort; rows glide, not jump", className, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [key, setKey] = React.useState(columns[columns.length - 1]?.key ?? "");
    const [dir, setDir] = React.useState<1 | -1>(-1);
    const sorted = React.useMemo(
      () =>
        [...rows].sort((a, b) => {
          const av = a[key], bv = b[key];
          const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av).localeCompare(String(bv));
          return cmp * dir;
        }),
      [rows, key, dir]
    );
    const click = (k: string) => {
      if (k === key) setDir((d) => (d === 1 ? -1 : 1));
      else {
        setKey(k);
        setDir(-1);
      }
    };
    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <div className="overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-border">
                {columns.map((c) => (
                  <th key={c.key} className="px-3 py-2.5">
                    <button
                      type="button"
                      onClick={() => click(c.key)}
                      aria-sort={key === c.key ? (dir === 1 ? "ascending" : "descending") : undefined}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md text-[11px] font-bold uppercase tracking-wider transition-colors",
                        key === c.key ? "text-primary" : "text-muted-foreground hover:text-foreground",
                        FOCUS_RING
                      )}
                    >
                      {c.label}
                      <motion.span
                        animate={{ rotate: key === c.key ? (dir === 1 ? 180 : 0) : 0, opacity: key === c.key ? 1 : 0.3 }}
                        transition={{ duration: reduceMotion ? 0 : 0.18 }}
                      >
                        <ChevronDownIcon size={13} />
                      </motion.span>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((r) => (
                <motion.tr
                  key={String(r[columns[0].key])}
                  layout={!reduceMotion}
                  transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  className="border-b border-border last:border-0"
                >
                  {columns.map((c, ci) => (
                    <td key={c.key} className={cn("px-3 py-2.5", c.numeric && "text-right tabular-nums")}>
                      {c.highlightAt !== undefined && typeof r[c.key] === "number" ? (
                        <span className={cn("rounded px-1.5 py-0.5 text-[12px] font-bold tabular-nums", (r[c.key] as number) >= c.highlightAt ? "bg-success/10 text-success" : "text-foreground")}>
                          {r[c.key]}
                        </span>
                      ) : ci === 0 ? (
                        <strong className="font-semibold text-foreground">{r[c.key]}</strong>
                      ) : (
                        <span className="text-foreground">{r[c.key]}</span>
                      )}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {caption && <p className="mt-1.5 text-center text-[11px] text-muted-foreground">{caption}</p>}
      </div>
    );
  }
);
SortableGlideTable.displayName = "SortableGlideTable";

export { SortableGlideTable };
