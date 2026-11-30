"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { BadgeCheckIcon } from "../lib/icons";

export interface BeneficiaryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  name?: string;
  accountLabel?: string;
  verified?: boolean;
  lastPaidLabel?: string;
  onPay?: () => void;
  onSelect?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const BeneficiaryRow = React.forwardRef<HTMLDivElement, BeneficiaryRowProps>(
  ({ name = "Asha Verma", accountLabel = "HDFC ••4821", verified = true, lastPaidLabel = "Last paid ₹4,000 on 12 Nov", onPay, onSelect, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("");

    return (
      <motion.div
        ref={ref}
        whileTap={reduce ? undefined : { scale: 0.99 }}
        className={cn("flex w-full max-w-[380px] items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm", className)}
        {...props}
      >
        <button
          type="button"
          onClick={onSelect}
          aria-label={`Open beneficiary ${name}`}
          className="flex min-w-0 flex-1 items-center gap-3 text-left"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
            {initials}
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-1">
              <span className="truncate text-sm font-semibold">{name}</span>
              {verified && (
                <BadgeCheckIcon className="h-3.5 w-3.5 shrink-0 text-success" aria-label="Verified" />
              )}
            </span>
            <span className="block text-[11px] text-muted-foreground">{accountLabel}</span>
            <span className="block text-[10px] text-muted-foreground/80">{lastPaidLabel}</span>
          </span>
        </button>
        <motion.button
          type="button"
          whileTap={reduce ? undefined : { scale: 0.95 }}
          onClick={onPay}
          className="rounded-xl bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Pay
        </motion.button>
      </motion.div>
    );
  }
);
BeneficiaryRow.displayName = "BeneficiaryRow";

export { BeneficiaryRow };
