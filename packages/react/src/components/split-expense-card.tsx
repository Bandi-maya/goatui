"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";
import { Button } from "./button";

export interface SplitShare {
  id: string;
  name: string;
  initials: string;
  /** Their share; the user's own share is separate. */
  amount: number;
  settled?: boolean;
}

export interface SplitExpenseCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  title?: string;
  total?: number;
  shares?: SplitShare[];
  currency?: string;
  onSettle?: (id: string) => void;
  onRemindAll?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_SHARES: SplitShare[] = [
  { id: "s1", name: "Arjun", initials: "AR", amount: 24.5, settled: true },
  { id: "s2", name: "Priya", initials: "PR", amount: 24.5 },
  { id: "s3", name: "Kabir", initials: "KA", amount: 24.5 },
];

/** Split-expense card: per-person shares with settle buttons and a progress strip. */
const SplitExpenseCard = React.forwardRef<HTMLDivElement, SplitExpenseCardProps>(
  ({ title = "Dinner at Toit", total = 98, shares = DEFAULT_SHARES, currency = "$", onSettle, onRemindAll, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [settledIds, setSettledIds] = React.useState<Set<string>>(() => new Set(shares.filter((s) => s.settled).map((s) => s.id)));
    const settledAmt = shares.filter((s) => settledIds.has(s.id)).reduce((sum, s) => sum + s.amount, 0);
    const pct = total ? settledAmt / total : 0;
    const openCount = shares.filter((s) => !settledIds.has(s.id)).length;

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-sm", className)} {...props}>
        <div className="flex items-baseline justify-between">
          <h3 className="text-base font-bold">{title}</h3>
          <span className="text-sm font-bold tabular-nums">
            {currency}
            {total.toFixed(2)}
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
          <motion.div animate={{ width: `${pct * 100}%` }} transition={reduce ? { duration: 0 } : SPRING} className={cn("h-full rounded-full", pct >= 1 ? "bg-success" : "bg-primary")} />
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          <b className="tabular-nums text-foreground">
            {currency}
            {settledAmt.toFixed(2)}
          </b>{" "}
          collected
        </p>
        <ul className="mt-3 grid gap-2">
          {shares.map((s) => {
            const settled = settledIds.has(s.id);
            return (
              <li key={s.id} className="flex items-center gap-3 rounded-xl border border-border px-3 py-2">
                <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-bold", settled ? "bg-success/15 text-success" : "bg-muted text-muted-foreground")}>
                  {s.initials}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-medium">{s.name}</span>
                <span className="text-sm tabular-nums">{currency}{s.amount.toFixed(2)}</span>
                {settled ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-success">
                    <CheckIcon className="h-3.5 w-3.5" /> Settled
                  </span>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSettledIds((prev) => new Set(prev).add(s.id));
                      onSettle?.(s.id);
                    }}
                  >
                    Settle
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
        {openCount > 0 ? (
          <Button variant="ghost" size="sm" className="mt-3 w-full justify-center" onClick={onRemindAll}>
            Remind {openCount} {openCount === 1 ? "person" : "people"}
          </Button>
        ) : (
          <p className="mt-3 text-center text-xs font-semibold text-success">Everyone has paid</p>
        )}
      </div>
    );
  }
);
SplitExpenseCard.displayName = "SplitExpenseCard";

export { SplitExpenseCard };
