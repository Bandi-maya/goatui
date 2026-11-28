"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick01Icon } from "@hugeicons/core-free-icons";

export interface InvoiceRow {
  id: string | number;
  number: string; // e.g. "INV-0042"
  client: string;
  status: "paid" | "pending" | "overdue";
  amount: number; // minor units avoided; plain number
  currency?: string;
}

export interface InvoiceTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  invoices?: InvoiceRow[];
  title?: string;
  onChange?: (selected: Array<string | number>) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.96 };

const STATUS: Record<InvoiceRow["status"], { label: string; cls: string; dot: string }> = {
  paid: {
    label: "Paid",
    cls: "border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    dot: "bg-emerald-500",
  },
  pending: {
    label: "Pending",
    cls: "border-amber-500/50 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    dot: "bg-amber-500",
  },
  overdue: {
    label: "Overdue",
    cls: "border-rose-500/50 bg-rose-500/10 text-rose-600 dark:text-rose-300",
    dot: "bg-rose-500",
  },
};

function defaultInvoices(): InvoiceRow[] {
  return [
    { id: 1, number: "INV-0042", client: "Acme", status: "paid", amount: 240 },
    { id: 2, number: "INV-0043", client: "Nimbus", status: "pending", amount: 120 },
    { id: 4, number: "INV-0044", client: "Kite", status: "overdue", amount: 86 },
    { id: 5, number: "INV-0045", client: "Acme", status: "paid", amount: 312 },
  ];
}

const money = (n: number, currency = "$") =>
  `${currency}${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const InvoiceTable = React.forwardRef<HTMLDivElement, InvoiceTableProps>(
  (
    {
      className,
      invoices = defaultInvoices(),
      title = "Invoices",
      onChange,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [selected, setSelected] = React.useState<Set<string | number>>(new Set());

    const commit = (next: Set<string | number>) => {
      setSelected(next);
      onChange?.([...next]);
    };
    const toggle = (id: string | number) =>
      commit(new Set(selected.has(id) ? [...selected].filter((s) => s !== id) : [...selected, id]));
    const allSelected = selected.size === invoices.length && invoices.length > 0;
    const toggleAll = () => commit(allSelected ? new Set() : new Set(invoices.map((i) => i.id)));

    const total = invoices
      .filter((i) => selected.has(i.id))
      .reduce((sum, i) => sum + i.amount, 0);
    const currency = invoices.find((i) => i.currency)?.currency ?? "$";

    const Checkbox: React.FC<{ checked: boolean; label: string; onToggle: () => void }> = ({
      checked,
      label,
      onToggle,
    }) => (
      <motion.button
        type="button"
        whileTap={reduceMotion ? undefined : TAP}
        onClick={onToggle}
        aria-pressed={checked}
        aria-label={label}
        className={clsx(
          "flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border-2 outline-none transition-colors duration-150",
          "focus-visible:ring-2 focus-visible:ring-ring",
          checked
            ? "border-primary bg-primary text-primary-foreground"
            : "border-muted-foreground/40 text-transparent hover:border-primary"
        )}
      >
        <HugeiconsIcon icon={Tick01Icon} size={10} strokeWidth={3} />
      </motion.button>
    );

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
        <div className="mb-2.5 sm:mb-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
          <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
          <span className="text-[10px] sm:text-[11px] tabular-nums text-muted-foreground">
            {selected.size > 0 ? `${selected.size} selected` : `${invoices.length} total`}
          </span>
        </div>

        {/* Header (Client folds into the invoice cell below sm) */}
        <div className="flex items-center gap-2 border-b border-border pb-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-muted-foreground/70">
          <Checkbox checked={allSelected} label="Select all invoices" onToggle={toggleAll} />
          <span className="min-w-0 flex-1">Invoice</span>
          <span className="hidden w-28 shrink-0 sm:block">Client</span>
          <span className="hidden w-20 shrink-0 sm:block">Status</span>
          <span className="w-16 sm:w-20 shrink-0 text-right">Amount</span>
        </div>

        <ul className="divide-y divide-border/60">
          {invoices.map((inv, row) => {
            const isSel = selected.has(inv.id);
            const s = STATUS[inv.status];
            return (
              <motion.li
                key={inv.id}
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15, ease: EASE_OUT, delay: reduceMotion ? 0 : row * 0.03 }}
                className={clsx(
                  "flex items-center gap-2 rounded-md px-1 py-2 transition-colors duration-100",
                  isSel ? "bg-primary/5" : "hover:bg-muted/50"
                )}
              >
                <Checkbox
                  checked={isSel}
                  label={`Select ${inv.number}`}
                  onToggle={() => toggle(inv.id)}
                />
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => toggle(inv.id)}
                    className="block max-w-full rounded-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="block whitespace-nowrap text-[11px] sm:text-xs font-bold tabular-nums text-foreground">
                      {inv.number}
                    </span>
                    <span className="block whitespace-nowrap text-[10px] text-muted-foreground sm:hidden">
                      {inv.client}
                    </span>
                    <span className="flex items-center gap-1 whitespace-nowrap text-[10px] font-semibold text-muted-foreground sm:hidden">
                      <span className={clsx("h-1.5 w-1.5 shrink-0 rounded-full", s.dot)} />
                      {s.label}
                    </span>
                  </button>
                </div>
                <span className="hidden w-28 shrink-0 truncate text-[11px] sm:text-xs text-muted-foreground sm:block">
                  {inv.client}
                </span>
                <span className="hidden w-20 shrink-0 sm:block">
                  <span
                    className={clsx(
                      "inline-flex items-center gap-1 rounded-full border px-1.5 py-px text-[9px] font-bold uppercase tracking-wide",
                      s.cls
                    )}
                  >
                    <span className={clsx("h-1 w-1 rounded-full", s.dot)} />
                    {s.label}
                  </span>
                </span>
                <span className="shrink-0 text-right text-[11px] sm:w-20 sm:text-xs font-bold tabular-nums text-foreground">
                  <span className="sm:hidden">{currency}{Math.round(inv.amount).toLocaleString()}</span>
                  <span className="hidden sm:inline">{money(inv.amount, currency)}</span>
                </span>
              </motion.li>
            );
          })}
        </ul>

        <div
          className={clsx(
            "mt-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-md border px-2.5 py-2 transition-colors duration-150",
            selected.size > 0 ? "border-primary/40 bg-primary/5" : "border-dashed border-border"
          )}
        >
          <p className="text-[11px] sm:text-xs font-semibold text-foreground">
            {selected.size > 0 ? `${selected.size} selected` : "Select invoices"}
          </p>
          <p className="text-[11px] sm:text-xs font-bold tabular-nums text-foreground">
            {money(total, currency)}
          </p>
        </div>
      </div>
    );
  }
);
InvoiceTable.displayName = "InvoiceTable";

export default InvoiceTable;
