"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";

export interface ErrorStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Shows a retry button. Return a promise to show the loading state while it runs. */
  onRetry?: () => void | Promise<void>;
  retryLabel?: string;
}

/** Inline failure message for a panel or list, with an optional retry. Uses role="alert". */
const ErrorState = React.forwardRef<HTMLDivElement, ErrorStateProps>(
  ({ title = "Something went wrong", description, onRetry, retryLabel = "Try again", className, ...props }, ref) => {
    const [busy, setBusy] = React.useState(false);
    return (
      <div ref={ref} role="alert" className={cn("flex flex-col items-center rounded-xl border border-destructive/30 bg-destructive/10 px-6 py-8 text-center", className)} {...props}>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {description && <p className="mt-1 max-w-xs text-xs text-muted-foreground">{description}</p>}
        {onRetry && (
          <Button
            className="mt-4"
            variant="outline"
            size="sm"
            loading={busy}
            onClick={async () => {
              setBusy(true);
              try {
                await onRetry();
              } finally {
                setBusy(false);
              }
            }}
          >
            {retryLabel}
          </Button>
        )}
      </div>
    );
  }
);
ErrorState.displayName = "ErrorState";

export { ErrorState };
