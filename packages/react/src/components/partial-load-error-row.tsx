"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StAlert, StRefresh } from "./states-shared";

export interface PartialLoadErrorRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** How many items failed. */
  failedCount?: number;
  message?: string;
  onRetry?: () => void;
  retrying?: boolean;
}

const PartialLoadErrorRow = React.forwardRef<HTMLDivElement, PartialLoadErrorRowProps>(
  (
    { failedCount, message, onRetry, retrying = false, className, ...props },
    ref,
  ) => {
    const text = message ?? (failedCount !== undefined
      ? `${failedCount} ${failedCount === 1 ? "item" : "items"} failed to load.`
      : "Some items failed to load.");
    return (
      <div
        ref={ref}
        role="alert"
        className={cn(
          "flex items-center gap-3 rounded-lg border border-dashed border-border bg-muted/40 px-4 py-2.5",
          className,
        )}
        {...props}
      >
        <span className="shrink-0 text-muted-foreground"><StAlert width={14} height={14} /></span>
        <p className="min-w-0 flex-1 text-xs text-foreground">{text}</p>
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            disabled={retrying}
            className="flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-foreground underline underline-offset-2 hover:opacity-80 disabled:opacity-50"
          >
            <StRefresh width={11} height={11} className={retrying ? "animate-spin" : undefined} />
            {retrying ? "Retrying..." : "Retry"}
          </button>
        ) : null}
      </div>
    );
  },
);
PartialLoadErrorRow.displayName = "PartialLoadErrorRow";
export { PartialLoadErrorRow };
