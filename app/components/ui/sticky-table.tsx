"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface StickyTableColumn {
  key: string;
  label: string;
  align?: "left" | "right" | "center";
  format?: (value: any, row: Record<string, any>) => React.ReactNode;
}

export interface StickyTableProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: StickyTableColumn[];
  data?: Record<string, any>[];
  caption?: string;
  maxHeight?: number;
  stickyFirstColumn?: boolean;
}

const DEFAULT_COLUMNS: StickyTableColumn[] = [
  { key: "workspace", label: "Workspace" },
  { key: "owner", label: "Owner" },
  { key: "status", label: "Status" },
  { key: "region", label: "Region" },
  { key: "capacity", label: "Capacity" },
  { key: "costs", label: "Costs", align: "right" },
  { key: "edited", label: "Last edited", align: "right" },
];

const DEFAULT_DATA: Record<string, any>[] = [
  { workspace: "sales_by_day_api", owner: "John Doe", status: "Live", region: "US-West 1", capacity: "99%", costs: "$3,509.00", edited: "23/09/2026 13:00" },
  { workspace: "marketing_campaign", owner: "Jane Smith", status: "Live", region: "US-East 2", capacity: "80%", costs: "$5,720.00", edited: "22/09/2026 10:45" },
  { workspace: "test_environment", owner: "David Clark", status: "Inactive", region: "EU-Central 1", capacity: "40%", costs: "$800.00", edited: "25/09/2026 16:20" },
  { workspace: "sales_campaign", owner: "Jane Smith", status: "Live", region: "US-East 2", capacity: "80%", costs: "$5,720.00", edited: "22/09/2026 10:45" },
  { workspace: "development_env", owner: "Mike Johnson", status: "Inactive", region: "EU-West 1", capacity: "60%", costs: "$4,200.00", edited: "21/09/2026 14:30" },
  { workspace: "new_workspace_1", owner: "Alice Brown", status: "Inactive", region: "US-West 2", capacity: "75%", costs: "$2,100.00", edited: "24/09/2026 09:15" },
  { workspace: "billing_service", owner: "Priya Nair", status: "Live", region: "AP-South 1", capacity: "92%", costs: "$6,140.00", edited: "20/09/2026 08:05" },
  { workspace: "analytics_daily", owner: "Chen Wei", status: "Live", region: "AP-SE 1", capacity: "88%", costs: "$4,960.00", edited: "19/09/2026 22:41" },
];

const alignClass: Record<string, string> = {
  left: "text-left",
  right: "text-right",
  center: "text-center",
};

function StatusPill({ value }: { value: string }) {
  const live = value === "Live";
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] sm:text-xs font-semibold",
        live
          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
      )}
    >
      <span className={clsx("h-1.5 w-1.5 rounded-full", live ? "bg-emerald-500" : "bg-amber-500")} />
      {value}
    </span>
  );
}

const StickyTable = React.forwardRef<HTMLDivElement, StickyTableProps>(
  (
    {
      className,
      columns = DEFAULT_COLUMNS,
      data = DEFAULT_DATA,
      caption = "Overview of all registered workspaces within your organization.",
      maxHeight = 380,
      stickyFirstColumn = true,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const scrollRef = React.useRef<HTMLDivElement>(null);
    const [scrollState, setScrollState] = React.useState({ top: false, left: false, right: false });

    const updateScrollState = React.useCallback(() => {
      const el = scrollRef.current;
      if (!el) return;
      setScrollState({
        top: el.scrollTop > 0,
        left: el.scrollLeft > 0,
        right: el.scrollLeft + el.clientWidth < el.scrollWidth - 1,
      });
    }, []);

    React.useEffect(() => {
      updateScrollState();
      window.addEventListener("resize", updateScrollState);
      return () => window.removeEventListener("resize", updateScrollState);
    }, [updateScrollState]);

    return (
      <div
        ref={ref}
        className={clsx(
          "relative w-full overflow-hidden rounded-md border border-border bg-card",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        {/* Below sm every row reflows into a card: nothing clipped, nothing removed */}
        <div className="sm:hidden">
          {caption && <p className="px-3 pt-3 pb-1 text-[11px] leading-snug text-muted-foreground">{caption}</p>}
          <ul className="divide-y divide-border">
            {data.map((row, rowIndex) => (
              <li key={row.workspace ?? rowIndex} className="px-3 py-2.5">
                <div className="min-w-0 break-words text-xs font-semibold text-foreground">
                  {columns[0] && (columns[0].format ? columns[0].format(row[columns[0].key], row) : row[columns[0].key])}
                </div>
                <dl className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-1.5">
                  {columns.slice(1).map((col, ci) => (
                    <div key={col.key} className={clsx("min-w-0", ci === columns.length - 2 && "col-span-2")}>
                      <dt className="text-[9px] font-semibold uppercase tracking-wide text-muted-foreground/70">{col.label}</dt>
                      <dd className="text-[11px] tabular-nums text-foreground">
                        {col.format
                          ? col.format(row[col.key], row)
                          : col.key === "status"
                            ? <StatusPill value={String(row[col.key])} />
                            : row[col.key]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>

        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          style={{ maxHeight }}
          className="hidden w-full overflow-auto sm:block"
        >
          <table className="w-full min-w-[560px] sm:min-w-[720px] border-collapse text-left">
            {caption && (
              <caption className="px-3 sm:px-4 pt-3 pb-1 text-left text-xs sm:text-sm text-muted-foreground">
                {caption}
              </caption>
            )}
            <thead className="sticky top-0 z-20">
              <tr
                className={clsx(
                  "bg-card transition-shadow duration-200",
                  scrollState.top && "shadow-[0_1px_0_var(--border),0_8px_16px_-12px_rgba(16,24,40,0.25)]"
                )}
              >
                {columns.map((col, i) => (
                  <th
                    key={col.key}
                    className={clsx(
                      "border-b border-border bg-card px-2 sm:px-4 py-2 sm:py-3 text-[11px] sm:text-sm font-semibold text-foreground whitespace-nowrap",
                      alignClass[col.align ?? "left"],
                      stickyFirstColumn && i === 0 && "sticky left-0 z-10"
                    )}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {data.map((row, rowIndex) => (
                <tr
                  key={row.workspace ?? rowIndex}
                  className="group transition-colors duration-150 hover:bg-muted/40"
                >
                  {columns.map((col, i) => {
                    const raw = row[col.key];
                    const content = col.format
                      ? col.format(raw, row)
                      : col.key === "status"
                        ? <StatusPill value={String(raw)} />
                        : raw;
                    return (
                      <td
                        key={col.key}
                        className={clsx(
                          "px-2 sm:px-4 py-2 sm:py-3 text-[11px] sm:text-sm text-muted-foreground whitespace-nowrap tabular-nums",
                          alignClass[col.align ?? "left"],
                          stickyFirstColumn &&
                            i === 0 &&
                            "sticky left-0 z-10 bg-card font-medium text-foreground transition-shadow duration-200 group-hover:bg-muted",
                          stickyFirstColumn &&
                            i === 0 &&
                            scrollState.left &&
                            "shadow-[8px_0_12px_-8px_rgba(16,24,40,0.25)]"
                        )}
                      >
                        {content}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right-edge fade hint while more columns are hidden */}
        <motion.div
          aria-hidden
          initial={false}
          animate={{ opacity: scrollState.right ? 1 : 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-8 sm:block bg-gradient-to-l from-card to-transparent"
        />
      </div>
    );
  }
);
StickyTable.displayName = "StickyTable";

export default StickyTable;
