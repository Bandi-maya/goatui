"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";

export interface SortableRow {
  id: string | number;
  name: string;
  category: string;
  score: number;
  change: number;
}

export interface SortableTableProps extends React.HTMLAttributes<HTMLDivElement> {
  rows?: SortableRow[];
  title?: string;
}

type SortKey = "name" | "category" | "score" | "change";

// Kowalski motion rules: layout spring, high damping, no bounce.
const ROW_SPRING = { type: "spring", stiffness: 380, damping: 36, mass: 0.8 } as const;

function defaultRows(): SortableRow[] {
  return [
    { id: 1, name: "Tables", category: "Data", score: 98, change: 4 },
    { id: 2, name: "Calendars", category: "Forms", score: 91, change: 7 },
    { id: 3, name: "Timelines", category: "Data", score: 87, change: -2 },
    { id: 4, name: "Lists", category: "Data", score: 84, change: 1 },
    { id: 5, name: "Pickers", category: "Forms", score: 79, change: 3 },
  ];
}

const HEADERS: { key: SortKey; label: string; numeric?: boolean; hideOnMobile?: boolean }[] = [
  { key: "name", label: "Area" },
  { key: "category", label: "Type", hideOnMobile: true },
  { key: "score", label: "Score", numeric: true },
  { key: "change", label: "Δ", numeric: true },
];

const SortableTable = React.forwardRef<HTMLDivElement, SortableTableProps>(
  ({ className, rows = defaultRows(), title = "Sortable table", ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [sortKey, setSortKey] = React.useState<SortKey>("score");
    const [dir, setDir] = React.useState<1 | -1>(-1);

    const sorted = React.useMemo(() => {
      const copy = [...rows];
      copy.sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        const cmp =
          typeof av === "number" && typeof bv === "number"
            ? av - bv
            : String(av).localeCompare(String(bv));
        return cmp * dir;
      });
      return copy;
    }, [rows, sortKey, dir]);

    const clickHeader = (key: SortKey) => {
      if (key === sortKey) setDir((d) => (d === 1 ? -1 : 1));
      else {
        setSortKey(key);
        setDir(key === "name" || key === "category" ? 1 : -1);
      }
    };

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="mb-2.5 sm:mb-3 text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
        <div className="overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <table className="w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                {HEADERS.map((h) => (
                  <th key={h.key} className={clsx("py-1.5 pr-2", h.numeric && "text-right", h.key === "score" && "w-14 sm:w-20", h.key === "change" && "w-10 sm:w-14", h.hideOnMobile && "hidden sm:table-cell")}>
                    <button
                      type="button"
                      onClick={() => clickHeader(h.key)}
                      aria-sort={sortKey === h.key ? (dir === 1 ? "ascending" : "descending") : undefined}
                      className={clsx(
                        "inline-flex items-center gap-0.5 rounded px-1 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wide outline-none transition-colors",
                        "hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                        sortKey === h.key ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      {h.label}
                      <motion.span
                        animate={{ rotate: sortKey === h.key && dir === 1 ? 180 : 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.15 }}
                        className={clsx(sortKey === h.key ? "opacity-100" : "opacity-0")}
                      >
                        <HugeiconsIcon icon={ArrowDown01Icon} size={10} strokeWidth={2.5} />
                      </motion.span>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((row) => (
                <motion.tr
                  key={row.id}
                  layout={!reduceMotion}
                  transition={ROW_SPRING}
                  className="border-b border-border/60 last:border-0"
                >
                  <td className="py-2 pr-2 text-[11px] sm:text-xs font-semibold text-foreground">{row.name}</td>
                  <td className="hidden sm:table-cell py-2 pr-2">
                    <span className="rounded bg-muted px-1.5 py-px text-[10px] sm:text-[11px] font-medium text-muted-foreground">
                      {row.category}
                    </span>
                  </td>
                  <td className="py-2 pr-2 text-right text-[11px] sm:text-xs font-bold text-foreground tabular-nums">
                    {row.score}
                  </td>
                  <td
                    className={clsx(
                      "py-2 text-right text-[11px] sm:text-xs font-bold tabular-nums",
                      row.change > 0 && "text-emerald-600 dark:text-emerald-400",
                      row.change < 0 && "text-rose-600 dark:text-rose-400",
                      row.change === 0 && "text-muted-foreground/50"
                    )}
                  >
                    {row.change > 0 ? `+${row.change}` : row.change}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
);
SortableTable.displayName = "SortableTable";

export default SortableTable;
