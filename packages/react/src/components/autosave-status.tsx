"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { formatRelativeTime } from "./relative-time";

export type AutosaveState = "idle" | "saving" | "saved" | "error";

export interface AutosaveStatusProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: AutosaveState;
  /** When the last save finished. Shown as relative time and refreshed every 30 seconds. */
  savedAt?: Date | number;
  /** Shows a Retry button on error. */
  onRetry?: () => void;
  locale?: string;
}

/** Chip showing Saving, Saved with time, or a failed save with Retry. Polite live region. */
export const AutosaveStatus = React.forwardRef<HTMLSpanElement, AutosaveStatusProps>(({ status, savedAt, onRetry, locale, className, ...props }, ref) => {
  const [, tick] = React.useState(0);
  React.useEffect(() => {
    if (status !== "saved" || savedAt === undefined) return;
    const id = setInterval(() => tick((x) => x + 1), 30000);
    return () => clearInterval(id);
  }, [status, savedAt]);
  let text = "";
  if (status === "saving") text = "Saving...";
  else if (status === "saved") {
    const rel = savedAt !== undefined ? formatRelativeTime(savedAt, Date.now(), locale) : "";
    text = rel ? `Saved ${rel === "now" ? "just now" : rel}` : "Saved";
  } else if (status === "error") text = "Could not save";
  return (
    <span ref={ref} role="status" aria-live="polite" data-status={status} className={cn("inline-flex items-center gap-2 text-xs", status === "error" ? "text-destructive" : "text-muted-foreground", className)} {...props}>
      {status === "saving" && <span aria-hidden="true" className="size-3 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" />}
      {status === "saved" && <span aria-hidden="true">✓</span>}
      {text}
      {status === "error" && onRetry && (
        <button type="button" onClick={onRetry} className="inline-flex min-h-11 items-center font-medium text-primary underline-offset-4 hover:underline">Retry</button>
      )}
    </span>
  );
});
AutosaveStatus.displayName = "AutosaveStatus";
