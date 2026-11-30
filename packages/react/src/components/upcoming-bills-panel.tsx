"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BellIcon } from "../lib/icons";
import { Button } from "./button";

export interface UpcomingBill {
  id: string;
  name: string;
  amount: number;
  /** Days until due; negative = overdue. */
  dueInDays: number;
  monogram?: string;
  tint?: string;
}

export interface UpcomingBillsPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  bills?: UpcomingBill[];
  currency?: string;
  onPay?: (id: string) => void;
  onRemind?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_BILLS: UpcomingBill[] = [
  { id: "b1", name: "Electricity", amount: 62.3, dueInDays: -2, monogram: "El", tint: "hsl(38 80% 86%)" },
  { id: "b2", name: "Internet", amount: 45, dueInDays: 1, monogram: "In", tint: "hsl(221 60% 90%)" },
  { id: "b3", name: "Phone", amount: 28, dueInDays: 5, monogram: "Ph", tint: "hsl(160 50% 88%)" },
];

function dueLabel(days: number) {
  if (days < 0) return `${-days}d overdue`;
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `Due in ${days}d`;
}

/** Upcoming bills with urgency-colored due chips and pay/remind actions. */
const UpcomingBillsPanel = React.forwardRef<HTMLDivElement, UpcomingBillsPanelProps>(
  ({ bills = DEFAULT_BILLS, currency = "$", onPay, onRemind, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [paidIds, setPaidIds] = React.useState<Set<string>>(new Set());
    const dueSoon = bills.filter((b) => b.dueInDays <= 1 && !paidIds.has(b.id)).length;

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card shadow-sm", className)} {...props}>
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <BellIcon className="h-4 w-4" />
            {dueSoon > 0 ? <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-white">{dueSoon}</span> : null}
          </span>
          <div>
            <h3 className="text-base font-bold">Bills</h3>
            <p className="text-xs text-muted-foreground">{dueSoon > 0 ? `${dueSoon} need attention` : "All under control"}</p>
          </div>
        </div>
        <ul className="divide-y divide-border">
          {bills.map((b) => {
            const paid = paidIds.has(b.id);
            const tone = b.dueInDays < 0 ? "bg-destructive/15 text-destructive" : b.dueInDays <= 1 ? "bg-warning/15 text-warning" : "bg-muted text-muted-foreground";
            return (
              <li key={b.id} className="flex items-center gap-3 px-5 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold" style={{ backgroundColor: b.tint }}>
                  {b.monogram ?? b.name.slice(0, 2)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={cn("truncate text-sm font-semibold", paid && "text-muted-foreground line-through")}>{b.name}</p>
                  <span className={cn("rounded-full px-1.5 py-0.5 text-[10px] font-bold", paid ? "bg-success/15 text-success" : tone)}>{paid ? "Paid" : dueLabel(b.dueInDays)}</span>
                </div>
                <span className="text-sm font-bold tabular-nums">
                  {currency}
                  {b.amount.toFixed(2)}
                </span>
                {!paid ? (
                  <motion.span whileTap={reduce ? undefined : { scale: 0.95 }} transition={SPRING}>
                    <Button
                      size="sm"
                      variant={b.dueInDays < 0 ? "default" : "outline"}
                      onClick={() => {
                        setPaidIds((prev) => new Set(prev).add(b.id));
                        onPay?.(b.id);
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
UpcomingBillsPanel.displayName = "UpcomingBillsPanel";

export { UpcomingBillsPanel };
