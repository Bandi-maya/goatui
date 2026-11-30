"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FloatingLabelInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "placeholder"> {
  /** The label. It sits in the field and floats up when the field has focus or a value. */
  label: string;
  hasError?: boolean;
  /** Helper or error text under the field. */
  message?: React.ReactNode;
}

/** Text field with a label that floats above the value. Built on the label and peer-placeholder pattern, so it needs no JS state. */
const FloatingLabelInput = React.forwardRef<HTMLInputElement, FloatingLabelInputProps>(({ label, hasError, message, id, className, ...props }, ref) => {
  const auto = React.useId();
  const fid = id ?? auto;
  const mid = `${fid}-msg`;
  return (
    <div className={cn("w-full max-w-sm", className)}>
      <div className="relative">
        <input
          ref={ref}
          id={fid}
          placeholder=" "
          aria-invalid={hasError || undefined}
          aria-describedby={message ? mid : undefined}
          className={cn(
            "peer h-14 w-full rounded-xl border bg-background px-3 pb-1 pt-5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
            hasError ? "border-destructive" : "border-input"
          )}
          {...props}
        />
        <label
          htmlFor={fid}
          className="pointer-events-none absolute left-3 top-2 origin-left text-xs text-muted-foreground transition-all duration-150 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs motion-reduce:transition-none"
        >
          {label}
        </label>
      </div>
      {message && (
        <p id={mid} className={cn("mt-1 text-xs", hasError ? "text-destructive" : "text-muted-foreground")}>
          {message}
        </p>
      )}
    </div>
  );
});
FloatingLabelInput.displayName = "FloatingLabelInput";
export { FloatingLabelInput };
