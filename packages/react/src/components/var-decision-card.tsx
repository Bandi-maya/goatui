"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** VAR review: check in progress, then the announced decision. */
export interface VarDecisionCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onResolve"> {
  incident?: string;
  minute?: number;
  decisionLabel?: string;
  defaultResolved?: boolean;
  onResolve?: () => void;
}

export const VarDecisionCard = React.forwardRef<HTMLDivElement, VarDecisionCardProps>(
  function VarDecisionCard(
    {
      className,
      incident = "possible penalty - handball",
      minute = 71,
      decisionLabel = "No penalty. Play on.",
      defaultResolved = false,
      onResolve,
      ...props
    },
    ref
  ) {
    const [resolved, setResolved] = React.useState(defaultResolved);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)] transition-colors",
          resolved ? "border-border" : "border-warning",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-foreground">
            <span
              className={cn("h-2 w-2 rounded-full", resolved ? "bg-success" : "animate-pulse bg-warning")}
              aria-hidden="true"
            />
            VAR
          </span>
          <span className="text-xs text-muted-foreground tabular-nums">{minute}&prime;</span>
        </div>
        <p className="mt-2 text-sm text-foreground">Checking: {incident}</p>
        {resolved ? (
          <p role="status" className="mt-2 rounded-md bg-success/10 px-3 py-2 text-sm font-medium text-success">
            {decisionLabel}
          </p>
        ) : (
          <button
            type="button"
            onClick={() => {
              setResolved(true);
              onResolve?.();
            }}
            className="mt-2.5 w-full rounded-md border border-border bg-transparent px-3 py-2 text-xs font-medium text-foreground"
          >
            Show the decision
          </button>
        )}
      </div>
    );
  }
);

export default VarDecisionCard;
