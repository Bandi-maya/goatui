"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PvCheck, PvKeyRound } from "./privacy-shared";

export interface SecurityKeyStepCardProps {
  step?: number;
  totalSteps?: number;
  title?: string;
  description?: string;
  status?: "pending" | "active" | "done";
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

const SecurityKeyStepCard = React.forwardRef<HTMLDivElement, SecurityKeyStepCardProps>(
  (
    {
      step = 1,
      totalSteps = 3,
      title = "Insert your security key",
      description = "Plug in the key or hold it near this device, then touch it when it blinks.",
      status = "active",
      actionLabel = "I touched the key",
      onAction,
      className,
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-status={status}
      className={cn(
        "rounded-xl border p-4",
        status === "active" ? "border-primary/50 bg-primary/5" : "border-border bg-card",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
            status === "done" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
          )}
        >
          {status === "done" ? <PvCheck width={14} height={14} /> : <PvKeyRound width={14} height={14} />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
            Step {step} of {totalSteps}
          </p>
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        </div>
        {status === "done" ? (
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">Done</span>
        ) : null}
      </div>
      {status !== "done" ? (
        <>
          <p className="mt-2 text-xs text-muted-foreground">{description}</p>
          {status === "active" && onAction ? (
            <button
              type="button"
              onClick={onAction}
              className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
            >
              {actionLabel}
            </button>
          ) : null}
        </>
      ) : null}
    </div>
  ),
);
SecurityKeyStepCard.displayName = "SecurityKeyStepCard";
export { SecurityKeyStepCard };
