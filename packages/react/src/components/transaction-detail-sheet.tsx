"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CopyIcon, XIcon } from "../lib/icons";
import { Button } from "./button";

export interface TransactionDetail {
  id: string;
  merchant: string;
  amount: number;
  status: "completed" | "pending" | "failed";
  dateLabel: string;
  category?: string;
  account?: string;
  note?: string;
}

export interface TransactionDetailSheetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  open?: boolean;
  transaction?: TransactionDetail;
  currency?: string;
  onClose?: () => void;
  onReport?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const STATUS_STYLES: Record<TransactionDetail["status"], string> = {
  completed: "bg-success/15 text-success",
  pending: "bg-warning/15 text-warning",
  failed: "bg-destructive/15 text-destructive",
};

/** Bottom sheet with one transaction's facts, copyable ID and report action. */
const TransactionDetailSheet = React.forwardRef<HTMLDivElement, TransactionDetailSheetProps>(
  (
    {
      open = true,
      transaction = { id: "TXN-90412", merchant: "Swiggy", amount: -18.4, status: "completed", dateLabel: "Today, 1:22 PM", category: "Food", account: "HDFC •••• 6789", note: "Lunch with the team" },
      currency = "$",
      onClose,
      onReport,
      className,
      ...props
    },
    ref
  ) => {
    const reduce = useReducedMotion();
    const [copied, setCopied] = React.useState(false);
    const income = transaction.amount >= 0;

    const rows: [string, React.ReactNode][] = [
      ["Status", <span key="s" className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold capitalize", STATUS_STYLES[transaction.status])}>{transaction.status}</span>],
      ["Date", transaction.dateLabel],
      ...(transaction.category ? [["Category", transaction.category] as [string, React.ReactNode]] : []),
      ...(transaction.account ? [["Account", transaction.account] as [string, React.ReactNode]] : []),
      [
        "Transaction ID",
        <span key="id" className="flex items-center gap-1">
          <code className="text-xs">{transaction.id}</code>
          <button
            type="button"
            aria-label="Copy transaction ID"
            onClick={() => {
              void navigator.clipboard?.writeText(transaction.id).catch(() => undefined);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1400);
            }}
            className="rounded p-0.5 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {copied ? <span className="text-[10px] font-bold text-success">Copied</span> : <CopyIcon className="h-3 w-3" />}
          </button>
        </span>,
      ],
    ];

    return (
      <AnimatePresence>
        {open ? (
          <motion.div ref={ref} role="dialog" aria-modal="true" aria-label={`Transaction at ${transaction.merchant}`} className={cn("fixed inset-0 z-50", className)} {...props}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={reduce ? { duration: 0 } : { duration: 0.2 }} className="absolute inset-0 bg-foreground/40" onClick={onClose} />
            <motion.section
              initial={reduce ? { opacity: 0 } : { y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { y: "100%" }}
              transition={reduce ? { duration: 0 } : SPRING}
              className="absolute inset-x-0 bottom-0 mx-auto w-full max-w-md rounded-t-3xl bg-card p-6 shadow-xl"
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" aria-hidden />
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold">{transaction.merchant}</h3>
                  <p className={cn("mt-0.5 text-2xl font-bold tabular-nums", income ? "text-success" : "text-foreground")}>
                    {income ? "+" : "−"}
                    {currency}
                    {Math.abs(transaction.amount).toFixed(2)}
                  </p>
                </div>
                <button type="button" aria-label="Close" onClick={onClose} className="rounded-md p-1.5 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <XIcon className="h-4 w-4" />
                </button>
              </div>
              {transaction.note ? <p className="mt-2 rounded-xl bg-muted/50 px-3 py-2 text-xs text-muted-foreground">{transaction.note}</p> : null}
              <dl className="mt-4 grid gap-2.5">
                {rows.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between text-sm">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <Button variant="ghost" size="sm" className="mt-4 w-full justify-center text-destructive" onClick={() => onReport?.(transaction.id)}>
                Report a problem
              </Button>
            </motion.section>
          </motion.div>
        ) : null}
      </AnimatePresence>
    );
  }
);
TransactionDetailSheet.displayName = "TransactionDetailSheet";

export { TransactionDetailSheet };
