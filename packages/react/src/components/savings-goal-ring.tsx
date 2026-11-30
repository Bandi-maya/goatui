"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { PlusIcon } from "../lib/icons";
import { Button } from "./button";

export interface SavingsGoalRingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  goal?: string;
  saved?: number;
  target?: number;
  currency?: string;
  onAddFunds?: (amount: number) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

/** Savings goal with an animated progress ring and quick-add amounts. */
const SavingsGoalRing = React.forwardRef<HTMLDivElement, SavingsGoalRingProps>(
  ({ goal = "Japan trip", saved = 1840, target = 3000, currency = "$", onAddFunds, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const pct = Math.min(1, saved / target);
    const R = 52;
    const C = 2 * Math.PI * R;

    return (
      <div ref={ref} className={cn("w-full max-w-xs rounded-2xl border border-border bg-card p-5 text-center shadow-sm", className)} {...props}>
        <h3 className="text-base font-bold">{goal}</h3>
        <div className="relative mx-auto mt-3 h-32 w-32">
          <svg viewBox="0 0 120 120" className="h-32 w-32 -rotate-90">
            <circle cx="60" cy="60" r={R} fill="none" className="stroke-muted" strokeWidth="10" />
            <motion.circle
              cx="60"
              cy="60"
              r={R}
              fill="none"
              className="stroke-primary"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={C}
              initial={{ strokeDashoffset: C }}
              animate={{ strokeDashoffset: C * (1 - pct) }}
              transition={reduce ? { duration: 0 } : { ...SPRING, delay: 0.1 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-bold tabular-nums">{Math.round(pct * 100)}%</span>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">funded</span>
          </div>
        </div>
        <p className="mt-2 text-sm tabular-nums">
          <b>
            {currency}
            {saved.toLocaleString()}
          </b>{" "}
          <span className="text-muted-foreground">of {currency}{target.toLocaleString()}</span>
        </p>
        <div className="mt-3 flex justify-center gap-2">
          {[25, 50, 100].map((amt) => (
            <Button key={amt} size="sm" variant="outline" onClick={() => onAddFunds?.(amt)}>
              <PlusIcon className="mr-0.5 h-3 w-3" />
              {currency}
              {amt}
            </Button>
          ))}
        </div>
      </div>
    );
  }
);
SavingsGoalRing.displayName = "SavingsGoalRing";

export { SavingsGoalRing };
