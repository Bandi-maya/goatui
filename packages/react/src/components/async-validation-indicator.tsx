import * as React from "react";
import { cn } from "../lib/utils";
import type { ValidationStatus } from "../hooks/use-async-validation";

export interface AsyncValidationIndicatorProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: ValidationStatus;
  /** Error text for status "invalid". */
  message?: string;
  validatingLabel?: string;
  validLabel?: string;
}

/** Small status line for a field being checked on the server, such as "Checking username...". Pair with useAsyncValidation. Renders an empty live region while idle so later changes are announced. */
export const AsyncValidationIndicator = React.forwardRef<HTMLSpanElement, AsyncValidationIndicatorProps>(({ status, message, validatingLabel = "Checking...", validLabel = "Available", className, ...props }, ref) => {
  const text = status === "validating" ? validatingLabel : status === "valid" ? validLabel : status === "invalid" ? message || "Not valid" : "";
  return (
    <span ref={ref} role="status" aria-live="polite" data-status={status} className={cn("inline-flex min-h-5 items-center gap-1.5 text-xs", status === "invalid" ? "text-destructive" : status === "valid" ? "text-success" : "text-muted-foreground", className)} {...props}>
      {status === "validating" && <span aria-hidden="true" className="size-3 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" />}
      {status === "valid" && <span aria-hidden="true">✓</span>}
      {status === "invalid" && <span aria-hidden="true">!</span>}
      {text}
    </span>
  );
});
AsyncValidationIndicator.displayName = "AsyncValidationIndicator";
