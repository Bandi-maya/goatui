"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { AlertTriangleIcon } from "../lib/icons";

export type DisputeReason = "not-me" | "wrong-amount" | "duplicate" | "not-received";

export interface TransactionDisputeCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  transactionLabel?: string;
  amountLabel?: string;
  dateLabel?: string;
  reasons?: { id: DisputeReason; label: string }[];
  onSubmit?: (reason: DisputeReason) => void;
  onCancel?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const DEFAULT_REASONS: { id: DisputeReason; label: string }[] = [
  { id: "not-me", label: "Not me" },
  { id: "wrong-amount", label: "Wrong amount" },
  { id: "duplicate", label: "Charged twice" },
  { id: "not-received", label: "Item not received" },
];

const TransactionDisputeCard = React.forwardRef<HTMLDivElement, TransactionDisputeCardProps>(
  ({ transactionLabel = "Metro Electronics", amountLabel = "₹12,499", dateLabel = "24 Nov 2026", reasons = DEFAULT_REASONS, onSubmit, onCancel, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [reason, setReason] = React.useState<DisputeReason | null>(null);

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[340px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
            <AlertTriangleIcon className="h-4.5 w-4.5" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">Dispute {amountLabel} at {transactionLabel}</span>
            <span className="text-[11px] text-muted-foreground">{dateLabel}</span>
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1.5" role="radiogroup" aria-label="Dispute reason">
          {reasons.map((r) => (
            <motion.button
              key={r.id}
              type="button"
              role="radio"
              aria-checked={reason === r.id}
              whileTap={reduce ? undefined : { scale: 0.96 }}
              onClick={() => setReason(r.id)}
              className={cn(
                "rounded-xl border px-2.5 py-2 text-left text-xs font-medium transition-colors",
                reason === r.id ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              )}
            >
              {r.label}
            </motion.button>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <Button size="sm" className="flex-1" disabled={reason === null} onClick={() => reason && onSubmit?.(reason)}>
            Raise dispute
          </Button>
          <Button size="sm" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </div>
    );
  }
);
TransactionDisputeCard.displayName = "TransactionDisputeCard";

export { TransactionDisputeCard };
