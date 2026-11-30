"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RescheduleCancelRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onAction"> {
  bookingLabel?: string;
  policyNote?: string;
  cancelFree?: boolean;
  onAction?: (action: "reschedule" | "cancel") => void;
}

const RescheduleCancelRow = React.forwardRef<HTMLDivElement, RescheduleCancelRowProps>(
  (
    {
      className,
      bookingLabel = "Fri 4 Dec, 2:30 PM - Signature haircut",
      policyNote = "Free to move or cancel until 24 hours before. After that the deposit is kept.",
      cancelFree = true,
      onAction,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-foreground">{bookingLabel}</span>
          <span className="block text-[11px] text-muted-foreground">{policyNote}</span>
        </span>
        <button
          type="button"
          onClick={() => onAction?.("reschedule")}
          className="shrink-0 rounded-md bg-primary px-2.5 py-1.5 text-[11px] font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Reschedule
        </button>
        <button
          type="button"
          onClick={() => onAction?.("cancel")}
          className={cn(
            "shrink-0 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors",
            cancelFree
              ? "border-border text-foreground hover:bg-muted"
              : "border-destructive/40 text-destructive hover:bg-destructive/5"
          )}
        >
          {cancelFree ? "Cancel free" : "Cancel booking"}
        </button>
      </div>
    </div>
  )
);
RescheduleCancelRow.displayName = "RescheduleCancelRow";

export { RescheduleCancelRow };
