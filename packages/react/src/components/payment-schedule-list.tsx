"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CalendarIcon, CheckIcon } from "../lib/icons";
import { Button } from "./button";

export interface ScheduledPayment {
  id: string;
  label: string;
  amount: number;
  dateLabel: string;
  autopay?: boolean;
  paid?: boolean;
}

export interface PaymentScheduleListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  payments?: ScheduledPayment[];
  currency?: string;
  onPayNow?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_PAYMENTS: ScheduledPayment[] = [
  { id: "p1", label: "Rent", amount: 950, dateLabel: "Dec 1", autopay: true },
  { id: "p2", label: "Internet", amount: 45, dateLabel: "Dec 3", autopay: true },
  { id: "p3", label: "Gym", amount: 30, dateLabel: "Dec 5" },
  { id: "p4", label: "Credit card", amount: 312.4, dateLabel: "Nov 28", paid: true },
];

/** Upcoming payment schedule with pay-now and paid strikethrough. */
const PaymentScheduleList = React.forwardRef<HTMLDivElement, PaymentScheduleListProps>(
  ({ payments = DEFAULT_PAYMENTS, currency = "$", onPayNow, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [paidIds, setPaidIds] = React.useState<Set<string>>(() => new Set(payments.filter((p) => p.paid).map((p) => p.id)));
    const due = payments.filter((p) => !paidIds.has(p.id)).reduce((s, p) => s + p.amount, 0);

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card shadow-sm", className)} {...props}>
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          <div>
            <h3 className="text-base font-bold">Scheduled</h3>
            <p className="text-xs text-muted-foreground">
              <b className="tabular-nums text-foreground">
                {currency}
                {due.toFixed(2)}
              </b>{" "}
              still due
            </p>
          </div>
        </div>
        <ul className="divide-y divide-border">
          {payments.map((p) => {
            const paid = paidIds.has(p.id);
            return (
              <li key={p.id} className="flex items-center gap-3 px-5 py-3">
                <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[10px] font-bold", paid ? "bg-success/15 text-success" : "bg-muted text-muted-foreground")}>
                  {paid ? <CheckIcon className="h-4 w-4" /> : p.dateLabel.split(" ")[1]}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={cn("truncate text-sm font-semibold", paid && "text-muted-foreground line-through")}>{p.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {p.dateLabel}
                    {p.autopay ? " · autopay" : ""}
                  </p>
                </div>
                <span className={cn("text-sm tabular-nums", paid ? "text-muted-foreground" : "font-bold")}>
                  {currency}
                  {p.amount.toFixed(2)}
                </span>
                {!paid && !p.autopay ? (
                  <motion.span whileTap={reduce ? undefined : { scale: 0.95 }} transition={SPRING}>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setPaidIds((prev) => new Set(prev).add(p.id));
                        onPayNow?.(p.id);
                      }}
                    >
                      Pay
                    </Button>
                  </motion.span>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
PaymentScheduleList.displayName = "PaymentScheduleList";

export { PaymentScheduleList };
