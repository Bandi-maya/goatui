"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, XIcon } from "../lib/icons";

/** The grid asks to pause your charge for an hour and pays you for it. */
export interface DemandResponseRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAnswer"> {
  utilityName?: string;
  windowLabel?: string;
  rewardLabel?: string;
  onAnswer?: (accepted: boolean) => void;
}

export const DemandResponseRow = React.forwardRef<HTMLDivElement, DemandResponseRowProps>(
  function DemandResponseRow(
    {
      className,
      utilityName = "Sample Discom",
      windowLabel = "7-8 PM today",
      rewardLabel = "Rs 40 credit",
      onAnswer,
      ...props
    },
    ref
  ) {
    const [answer, setAnswer] = React.useState<"accepted" | "skipped" | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          answer === "accepted"
            ? "border-success/50"
            : answer === "skipped"
              ? "border-border"
              : "border-primary/50",
          className
        )}
        {...props}
      >
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          {utilityName} request
        </p>
        <p className="mt-1 text-sm font-medium text-foreground">
          Pause charging {windowLabel}, earn{" "}
          <span className="text-success">{rewardLabel}</span>
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          The car still reaches your charge limit by morning.
        </p>
        {answer === null ? (
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setAnswer("accepted");
                onAnswer?.(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
            >
              <CheckIcon className="h-3 w-3" /> Pause and earn
            </button>
            <button
              type="button"
              onClick={() => {
                setAnswer("skipped");
                onAnswer?.(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground"
            >
              <XIcon className="h-3 w-3" /> Keep charging
            </button>
          </div>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            {answer === "accepted"
              ? `Charging pauses ${windowLabel}. ${rewardLabel} lands on your bill.`
              : "No change, the session continues."}
          </p>
        )}
      </div>
    );
  }
);

export default DemandResponseRow;
