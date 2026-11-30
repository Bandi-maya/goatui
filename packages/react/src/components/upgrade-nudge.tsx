"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { XIcon, ZapIcon } from "../lib/icons";
import { Button } from "./button";

export interface UpgradeNudgeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  used?: number;
  limit?: number;
  unitLabel?: string;
  planLabel?: string;
  message?: string;
  upgradeLabel?: string;
  onUpgrade?: () => void;
  onDismiss?: () => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const UpgradeNudge = React.forwardRef<HTMLDivElement, UpgradeNudgeProps>(
  ({
    used = 8,
    limit = 10,
    unitLabel = "projects",
    planLabel = "Pro",
    message,
    upgradeLabel,
    onUpgrade,
    onDismiss,
    className,
    ...props
  }, ref) => {
    const reduce = useReducedMotion();
    const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
    const near = pct >= 80;

    return (
      <div ref={ref} role={near ? "alert" : undefined} className={cn("w-full max-w-md rounded-2xl border bg-card p-4 shadow-sm", near ? "border-warning/50" : "border-border", className)} {...props}>
        <div className="flex items-start gap-3">
          <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", near ? "bg-warning/15 text-warning" : "bg-primary/10 text-primary")}>
            <ZapIcon className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold tracking-tight">
              {used} of {limit} {unitLabel} used
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {message ?? (near ? `You are close to the free limit. Upgrade to ${planLabel} for unlimited ${unitLabel}.` : `Upgrade to ${planLabel} for unlimited ${unitLabel} and priority support.`)}
            </p>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`${unitLabel} used`}>
              <motion.div
                className={cn("h-full rounded-full", near ? "bg-warning" : "bg-primary")}
                initial={reduce ? false : { width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={reduce ? { duration: 0 } : SPRING}
              />
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Button size="sm" onClick={onUpgrade}>{upgradeLabel ?? `Upgrade to ${planLabel}`}</Button>
              <button type="button" onClick={onDismiss} className="text-xs font-medium text-muted-foreground hover:text-foreground">Not now</button>
            </div>
          </div>
          <button type="button" aria-label="Dismiss" onClick={onDismiss} className="rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground">
            <XIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }
);
UpgradeNudge.displayName = "UpgradeNudge";

export { UpgradeNudge };
