"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Old issues keep working if you let them. */
export interface ArchiveIssueRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onResend"> {
  issueLabel?: string;
  viewsLabel?: string;
  onResend?: () => void;
}

export const ArchiveIssueRow = React.forwardRef<HTMLDivElement, ArchiveIssueRowProps>(
  function ArchiveIssueRow(
    {
      className,
      issueLabel = "Issue 38: Sample title",
      viewsLabel = "3,812 views",
      onResend,
      ...props
    },
    ref
  ) {
    const [resent, setResent] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{issueLabel}</p>
          <span className="text-xs tabular-nums text-muted-foreground">{viewsLabel}</span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">In the archive since last month.</p>
        <button
          type="button"
          onClick={() => {
            setResent(!resent);
            if (!resent) onResend?.();
          }}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            resent
              ? "border border-border bg-transparent text-foreground hover:bg-muted"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          )}
        >
          {resent ? "Undo resend" : "Resend to new subscribers"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {resent
            ? "Queued. Only subscribers who joined after it went out get it."
            : "New subscribers never saw it. Put it back to work."}
        </p>
      </div>
    );
  }
);

export default ArchiveIssueRow;
