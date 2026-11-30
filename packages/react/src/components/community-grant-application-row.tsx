"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A community grant bid: amount asked for, where it stands, when you hear. */
export interface CommunityGrantApplicationRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onWithdraw"> {
  project?: string;
  amount?: number;
  status?: "draft" | "submitted" | "awarded";
  decisionBy?: string;
  onWithdraw?: () => void;
}

export const CommunityGrantApplicationRow = React.forwardRef<HTMLDivElement, CommunityGrantApplicationRowProps>(
  function CommunityGrantApplicationRow(
    {
      className,
      project = "Orchard Lane play area rebuild",
      amount = 4800,
      status = "submitted",
      decisionBy = "30 January 2027",
      onWithdraw,
      ...props
    },
    ref
  ) {
    const [withdrawn, setWithdrawn] = React.useState(false);
    const tone =
      status === "awarded" ? "bg-success/10 text-success" : status === "draft" ? "bg-muted text-muted-foreground" : "bg-warning/10 text-warning";

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Community grant</p>
          <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", withdrawn ? "bg-destructive/10 text-destructive" : tone)}>
            {withdrawn ? "Withdrawn" : status}
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">{project}</p>
        <div className="mt-2 flex items-center justify-between rounded-md bg-muted px-2 py-1.5 text-xs">
          <span className="text-muted-foreground">Amount requested</span>
          <span className="font-semibold tabular-nums text-foreground">£{amount.toLocaleString()}</span>
        </div>
        {status === "submitted" && !withdrawn && (
          <button
            type="button"
            onClick={() => {
              setWithdrawn(true);
              onWithdraw?.();
            }}
            className="mt-3 rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
          >
            Withdraw the bid
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {withdrawn
            ? "Withdrawn. The panel will not score this bid."
            : status === "awarded"
              ? "Awarded in full. The funding agreement arrives by email."
              : status === "draft"
                ? "Draft saved. Submit before the round closes."
                : `With the grants panel now. Decision by ${decisionBy}.`}
        </p>
      </div>
    );
  }
);

export default CommunityGrantApplicationRow;
