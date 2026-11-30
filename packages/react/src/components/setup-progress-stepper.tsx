"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, LockIcon } from "../lib/icons";
import { Button } from "./button";

export interface SetupStep {
  id: string;
  title: string;
  detail?: string;
  status: "done" | "current" | "locked";
  actionLabel?: string;
}

export interface SetupProgressStepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  heading?: string;
  steps?: SetupStep[];
  onAction?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_STEPS: SetupStep[] = [
  { id: "account", title: "Create your account", detail: "Email confirmed.", status: "done" },
  { id: "workspace", title: "Name your workspace", detail: "Shown to everyone you invite.", status: "done" },
  { id: "billing", title: "Add billing details", detail: "Required before you publish.", status: "current", actionLabel: "Add billing" },
  { id: "publish", title: "Publish your first page", status: "locked" },
];

const SetupProgressStepper = React.forwardRef<HTMLDivElement, SetupProgressStepperProps>(
  ({ heading = "Getting set up", steps = DEFAULT_STEPS, onAction, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const doneCount = steps.filter((s) => s.status === "done").length;

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-sm", className)} {...props}>
        <div className="flex items-baseline justify-between">
          <p className="font-semibold tracking-tight">{heading}</p>
          <p className="text-xs text-muted-foreground tabular-nums">{doneCount}/{steps.length} done</p>
        </div>
        <ol className="mt-4">
          {steps.map((s, i) => {
            const lastRow = i === steps.length - 1;
            return (
              <li key={s.id} className="relative flex gap-3 pb-5 last:pb-0">
                {!lastRow ? (
                  <span aria-hidden className={cn("absolute left-[13px] top-7 h-[calc(100%-28px)] w-0.5 rounded-full", s.status === "done" ? "bg-success" : "bg-border")} />
                ) : null}
                <span
                  aria-hidden
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold",
                    s.status === "done" && "border-success bg-success text-card",
                    s.status === "current" && "border-primary bg-primary/10 text-primary",
                    s.status === "locked" && "border-border bg-muted text-muted-foreground"
                  )}
                >
                  {s.status === "done" ? <CheckIcon className="h-3.5 w-3.5" /> : s.status === "locked" ? <LockIcon className="h-3 w-3" /> : i + 1}
                  {s.status === "current" && !reduce ? (
                    <motion.span
                      className="absolute h-7 w-7 rounded-full border border-primary"
                      animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                    />
                  ) : null}
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className={cn("text-sm font-medium", s.status === "locked" && "text-muted-foreground")}>{s.title}</p>
                  {s.detail ? <p className="text-xs text-muted-foreground">{s.detail}</p> : null}
                  {s.status === "current" && s.actionLabel ? (
                    <Button size="sm" className="mt-2" onClick={() => onAction?.(s.id)}>{s.actionLabel}</Button>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }
);
SetupProgressStepper.displayName = "SetupProgressStepper";

export { SetupProgressStepper };
