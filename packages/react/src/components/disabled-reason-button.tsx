"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DisabledReasonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Why the button cannot be used. When set the button is unavailable and the reason is shown beneath it. */
  reason?: React.ReactNode;
}

/** A disabled button that says why, so users are not left guessing. Stays focusable and keeps the reason in its description. */
const DisabledReasonButton = React.forwardRef<HTMLButtonElement, DisabledReasonButtonProps>(({ reason, onClick, className, children, ...props }, ref) => {
  const id = React.useId();
  const blocked = reason !== undefined && reason !== null && reason !== false;
  return (
    <span className="inline-flex flex-col items-start gap-1.5">
      <button
        ref={ref}
        type="button"
        aria-disabled={blocked || undefined}
        aria-describedby={blocked ? id : undefined}
        onClick={(e) => {
          if (blocked) return e.preventDefault();
          onClick?.(e);
        }}
        className={cn(
          "inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          blocked && "cursor-not-allowed opacity-50",
          className
        )}
        {...props}
      >
        {children}
      </button>
      {blocked && (
        <span id={id} className="text-xs text-muted-foreground">
          {reason}
        </span>
      )}
    </span>
  );
});
DisabledReasonButton.displayName = "DisabledReasonButton";
export { DisabledReasonButton };
