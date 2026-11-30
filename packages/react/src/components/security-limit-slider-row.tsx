"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { ShieldIcon } from "../lib/icons";

export interface SecurityLimitSliderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  label?: string;
  limit?: number;
  min?: number;
  max?: number;
  step?: number;
  verificationThreshold?: number;
  currency?: string;
  onChange?: (limit: number) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const SecurityLimitSliderRow = React.forwardRef<HTMLDivElement, SecurityLimitSliderRowProps>(
  ({ label = "Online payments", limit = 50000, min = 5000, max = 200000, step = 5000, verificationThreshold = 100000, currency = "₹", onChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [value, setValue] = React.useState(limit);
    const pct = ((value - min) / (max - min)) * 100;
    const needsVerification = value > verificationThreshold;

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[380px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <ShieldIcon className={cn("h-4 w-4", needsVerification ? "text-warning" : "text-success")} />
            {label}
          </span>
          <motion.span
            key={value}
            initial={reduce ? false : { opacity: 0.5 }}
            animate={{ opacity: 1 }}
            className="text-sm font-bold tabular-nums"
          >
            {currency}{value.toLocaleString("en-IN")}
          </motion.span>
        </div>
        <div className="relative mt-3">
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <motion.div
              className={cn("h-full rounded-full", needsVerification ? "bg-warning" : "bg-success")}
              animate={{ width: `${pct}%` }}
              transition={reduce ? { duration: 0 } : SPRING}
            />
          </div>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            aria-label={`${label} daily limit`}
            onChange={(e) => {
              const next = Number(e.target.value);
              setValue(next);
              onChange?.(next);
            }}
            className="absolute inset-0 h-2 w-full cursor-pointer opacity-0"
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[10px] text-muted-foreground">
          <span>{currency}{min.toLocaleString("en-IN")}</span>
          <span>{currency}{max.toLocaleString("en-IN")}</span>
        </div>
        <p className={cn("mt-2 text-[11px]", needsVerification ? "text-warning" : "text-muted-foreground")}>
          {needsVerification
            ? `Above ${currency}${verificationThreshold.toLocaleString("en-IN")} each payment needs extra verification.`
            : "Instant approve: no extra verification at this limit."}
        </p>
      </div>
    );
  }
);
SecurityLimitSliderRow.displayName = "SecurityLimitSliderRow";

export { SecurityLimitSliderRow };
