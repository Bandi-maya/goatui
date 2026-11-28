"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon, Download01Icon } from "@hugeicons/core-free-icons";

export interface ExpandableRow {
  id: string | number;
  cells: React.ReactNode[];
  detail?: React.ReactNode;
  meta?: { label: string; value: string }[];
  description?: string;
}

export interface ExpandableTableProps extends React.HTMLAttributes<HTMLDivElement> {
  headers?: string[];
  rows?: ExpandableRow[];
  defaultOpenId?: string | number | null;
  onOpenChange?: (id: string | number, open: boolean) => void;
}

// Kowalski motion rules: spring with no bounce for expansion, short ease-out for chevrons.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const EXPAND_SPRING = { type: "spring", stiffness: 420, damping: 42, mass: 0.8 } as const;

const DEFAULT_HEADERS = ["Invoice", "Customer", "Status", "Amount", ""];

const DEFAULT_ROWS: ExpandableRow[] = [
  {
    id: "INV-0041",
    cells: ["INV-0041", "Acme Studio", "Paid", "$1,280.00"],
    description: "Brand refresh package, milestone 2 of 3. Includes component audit and theme tokens.",
    meta: [
      { label: "Issued", value: "Nov 12, 2026" },
      { label: "Due", value: "Nov 26, 2026" },
      { label: "Method", value: "UPI" },
    ],
  },
  {
    id: "INV-0042",
    cells: ["INV-0042", "Northwind Labs", "Pending", "$860.00"],
    description: "Monthly retainer for design engineering support and component reviews.",
    meta: [
      { label: "Issued", value: "Nov 18, 2026" },
      { label: "Due", value: "Dec 02, 2026" },
      { label: "Method", value: "Bank transfer" },
    ],
  },
  {
    id: "INV-0043",
    cells: ["INV-0043", "Kite & Anchor", "Overdue", "$2,450.00"],
    description: "Landing page rebuild with motion polish pass and accessibility fixes.",
    meta: [
      { label: "Issued", value: "Oct 28, 2026" },
      { label: "Due", value: "Nov 11, 2026" },
      { label: "Method", value: "Card" },
    ],
  },
];

function StatusBadge({ value }: { value: string }) {
  const styles: Record<string, string> = {
    Paid: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    Pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    Overdue: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  };
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] sm:text-xs font-semibold",
        styles[value] ?? "bg-muted text-muted-foreground"
      )}
    >
      {value}
    </span>
  );
}

const ExpandableTable = React.forwardRef<HTMLDivElement, ExpandableTableProps>(
  (
    {
      className,
      headers = DEFAULT_HEADERS,
      rows = DEFAULT_ROWS,
      defaultOpenId = "INV-0041",
      onOpenChange,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [openId, setOpenId] = React.useState<string | number | null>(defaultOpenId ?? null);

    const toggle = (id: string | number) => {
      const next = openId === id ? null : id;
      setOpenId(next);
      onOpenChange?.(id, next !== null);
    };

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full overflow-x-auto rounded-md border border-border bg-card",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border">
              {headers.map((header, i) => (
                <th
                  key={`${header}-${i}`}
                  className={clsx(
                    "px-2 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-sm font-semibold text-foreground whitespace-nowrap",
                    // Secondary columns fold into the expanded detail below sm
                    (i === 1 || i === 2) && "hidden sm:table-cell",
                    i === headers.length - 2 && "text-right",
                    i === headers.length - 1 && "w-10"
                  )}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row) => {
              const open = openId === row.id;
              return (
                <React.Fragment key={row.id}>
                  <tr
                    onClick={() => toggle(row.id)}
                    aria-expanded={open}
                    className={clsx(
                      "cursor-pointer select-none transition-colors duration-150",
                      open ? "bg-muted/50" : "hover:bg-muted/40"
                    )}
                  >
                    {row.cells.map((cell, i) => (
                      <td
                        key={i}
                        className={clsx(
                          "px-2 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-sm whitespace-nowrap",
                          (i === 1 || i === 2) && "hidden sm:table-cell",
                          i === 0 && "font-medium text-foreground",
                          i === 1 && "text-muted-foreground",
                          i === 2 && (typeof cell === "string" ? undefined : "text-muted-foreground"),
                          i === row.cells.length - 1 && "text-right font-semibold text-foreground tabular-nums"
                        )}
                      >
                        {i === 2 && typeof cell === "string" ? <StatusBadge value={cell} /> : cell}
                      </td>
                    ))}
                    <td className="px-2 sm:px-3 py-2.5 sm:py-3">
                      <motion.span
                        initial={false}
                        animate={{ rotate: open ? 180 : 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.2, ease: EASE_OUT }}
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground"
                      >
                        <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={2} />
                      </motion.span>
                    </td>
                  </tr>
                  <AnimatePresence initial={false}>
                    {open && (
                      <tr>
                        <td colSpan={headers.length} className="p-0 border-0">
                          <motion.div
                            initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={reduceMotion ? { duration: 0.12 } : EXPAND_SPRING}
                            className="overflow-hidden bg-muted/30"
                          >
                            <div className="px-3 sm:px-4 py-3 sm:py-4 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 sm:gap-6">
                              <div className="space-y-2">
                                {/* Columns hidden below sm resurface here, so nothing is lost */}
                                <dl className="flex flex-wrap gap-x-4 gap-y-1 sm:hidden">
                                  {row.cells.slice(1, 3).map((cell, i) => (
                                    <div key={i} className="flex items-baseline gap-1.5">
                                      <dt className="text-[10px] uppercase tracking-wide text-muted-foreground/80">
                                        {headers[i + 1]}
                                      </dt>
                                      <dd className="text-xs font-medium text-foreground">
                                        {i === 1 && typeof cell === "string" ? <StatusBadge value={cell} /> : cell}
                                      </dd>
                                    </div>
                                  ))}
                                </dl>
                                {row.description && (
                                  <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
                                    {row.description}
                                  </p>
                                )}
                                {row.detail}
                                {row.meta && (
                                  <dl className="flex flex-wrap gap-x-6 gap-y-1.5">
                                    {row.meta.map((m) => (
                                      <div key={m.label} className="flex items-baseline gap-1.5">
                                        <dt className="text-[10px] sm:text-[11px] uppercase tracking-wide text-muted-foreground/80">
                                          {m.label}
                                        </dt>
                                        <dd className="text-xs sm:text-sm font-medium text-foreground">
                                          {m.value}
                                        </dd>
                                      </div>
                                    ))}
                                  </dl>
                                )}
                              </div>
                              <div className="flex sm:flex-col items-start gap-2">
                                <motion.button
                                  whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                                  transition={EXPAND_SPRING}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold text-primary-foreground outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                  <HugeiconsIcon icon={Download01Icon} size={14} strokeWidth={2} />
                                  PDF
                                </motion.button>
                                <motion.button
                                  whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                                  transition={EXPAND_SPRING}
                                  className="inline-flex items-center rounded-full border border-border bg-card px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                  Remind
                                </motion.button>
                              </div>
                            </div>
                          </motion.div>
                        </td>
                      </tr>
                    )}
                  </AnimatePresence>
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }
);
ExpandableTable.displayName = "ExpandableTable";

export default ExpandableTable;
