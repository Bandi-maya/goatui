"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Kid staying home tomorrow: pick a reason and tell the school in one tap. */
export interface AbsenceReportRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onReport"> {
  childName?: string;
  dateLabel?: string;
  onReport?: (reason: string) => void;
}

const REASONS = ["Ill", "Appointment", "Family"];

export const AbsenceReportRow = React.forwardRef<HTMLDivElement, AbsenceReportRowProps>(
  function AbsenceReportRow(
    {
      className,
      childName = "Sample Child",
      dateLabel = "tomorrow, Friday Nov 28",
      onReport,
      ...props
    },
    ref
  ) {
    const [reason, setReason] = React.useState<string | null>(null);
    const [sent, setSent] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Report an absence</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {childName} will miss {dateLabel}.
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Reason">
          {REASONS.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={reason === r}
              onClick={() => {
                setReason(r);
                setSent(false);
              }}
              className={cn(
                "rounded-full border px-2.5 py-1 text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
                reason === r
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border bg-transparent text-muted-foreground hover:bg-muted"
              )}
            >
              {r}
            </button>
          ))}
        </div>
        <button
          type="button"
          disabled={!reason || sent}
          onClick={() => {
            if (!reason) return;
            setSent(true);
            onReport?.(reason);
          }}
          className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
        >
          {sent ? "School notified" : "Notify the school"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {sent
            ? "Marked as an explained absence; no call needed."
            : "Pick a reason, then send. Takes ten seconds."}
        </p>
      </div>
    );
  }
);

export default AbsenceReportRow;
