"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface InvoiceLineItem {
  label: string;
  /** Formatted amount, e.g. "$2,800". */
  amount: string;
}

export interface InvoiceCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Invoice number, e.g. "INV-2041". */
  number: string;
  /** Parties line, e.g. "North Studio → Lane Workshop". */
  parties?: string;
  /** Formatted total, e.g. "$4,860.00". */
  total: string;
  /** Pill text while unpaid, e.g. "Due 14 Dec". */
  dueLabel?: string;
  paidLabel?: string;
  items: readonly InvoiceLineItem[];
  paid?: boolean;
  defaultPaid?: boolean;
  onPaidChange?: (paid: boolean) => void;
  amountLabel?: string;
  payLabel?: string;
  paidButtonLabel?: string;
}

/** An invoice with expandable line items and a mark-as-paid toggle. */
const InvoiceCard = React.forwardRef<HTMLDivElement, InvoiceCardProps>(
  (
    {
      number,
      parties,
      total,
      dueLabel = "Due",
      paidLabel = "Paid",
      items,
      paid,
      defaultPaid = false,
      onPaidChange,
      amountLabel = "Amount due",
      payLabel = "Mark as paid",
      paidButtonLabel = "Marked paid",
      className,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [open, setOpen] = React.useState(false);
    const [inner, setInner] = React.useState(defaultPaid);
    const isPaid = paid ?? inner;
    const togglePaid = () => {
      if (paid === undefined) setInner(!isPaid);
      onPaidChange?.(!isPaid);
    };
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <strong className="block text-sm font-bold text-foreground">{number}</strong>
            {parties && <span className="block truncate text-xs text-muted-foreground">{parties}</span>}
          </div>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold",
              isPaid ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
            )}
          >
            {isPaid ? paidLabel : dueLabel}
          </span>
        </div>
        <div className="mt-3 flex items-baseline justify-between">
          <span className="text-xs text-muted-foreground">{amountLabel}</span>
          <strong className="text-lg font-bold tabular-nums text-foreground">{total}</strong>
        </div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="mt-2 flex h-11 w-full items-center justify-between rounded-md px-2 text-xs font-semibold text-primary transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>{open ? "Hide line items" : `${items.length} line items`}</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn("transition-transform", open && "rotate-180")}>
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              className="overflow-hidden"
            >
              <ul className="divide-y divide-border py-1">
                {items.map((it) => (
                  <li key={it.label} className="flex items-center justify-between py-2 text-xs">
                    <span className="text-muted-foreground">{it.label}</span>
                    <b className="tabular-nums text-foreground">{it.amount}</b>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          type="button"
          aria-pressed={isPaid}
          onClick={togglePaid}
          className={cn(
            "mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-md text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            isPaid ? "bg-primary/10 text-primary" : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {isPaid && (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
          )}
          {isPaid ? paidButtonLabel : payLabel}
        </button>
      </div>
    );
  }
);
InvoiceCard.displayName = "InvoiceCard";

export { InvoiceCard };
