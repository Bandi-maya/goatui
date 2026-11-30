"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InlineConfirmButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "onChange"> {
  /** Runs when the user confirms. */
  onConfirm?: () => void;
  confirmLabel?: React.ReactNode;
  cancelLabel?: React.ReactNode;
  /** Goes back to the first state after this many ms with no choice. 0 disables. */
  timeoutMs?: number;
}

/** First press swaps the button for Confirm and Cancel in the same spot, so there is no modal. */
const InlineConfirmButton = React.forwardRef<HTMLButtonElement, InlineConfirmButtonProps>(
  ({ onConfirm, confirmLabel = "Confirm", cancelLabel = "Cancel", timeoutMs = 4000, children, className, ...props }, ref) => {
    const [asking, setAsking] = React.useState(false);
    React.useEffect(() => {
      if (!asking || !timeoutMs) return;
      const t = setTimeout(() => setAsking(false), timeoutMs);
      return () => clearTimeout(t);
    }, [asking, timeoutMs]);
    const base = "inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
    if (!asking)
      return (
        <button ref={ref} type="button" onClick={() => setAsking(true)} className={cn(base, "border border-destructive/50 text-destructive hover:bg-destructive/10", className)} {...props}>
          {children}
        </button>
      );
    return (
      <span role="group" aria-label="Confirm action" className="inline-flex gap-2">
        <button
          type="button"
          autoFocus
          onClick={() => {
            setAsking(false);
            onConfirm?.();
          }}
          className={cn(base, "bg-destructive text-destructive-foreground")}
        >
          {confirmLabel}
        </button>
        <button type="button" onClick={() => setAsking(false)} className={cn(base, "border border-border bg-card text-foreground hover:bg-muted")}>
          {cancelLabel}
        </button>
      </span>
    );
  }
);
InlineConfirmButton.displayName = "InlineConfirmButton";
export { InlineConfirmButton };
