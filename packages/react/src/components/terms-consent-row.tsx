"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FxCheck } from "./forms-extras-shared";

export interface TermsConsentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  termsHref?: string;
  privacyHref?: string;
  error?: string | null;
  label?: React.ReactNode;
}

const TermsConsentRow = React.forwardRef<HTMLDivElement, TermsConsentRowProps>(
  (
    {
      className,
      checked,
      defaultChecked = false,
      onChange,
      termsHref = "#terms",
      privacyHref = "#privacy",
      error = null,
      label,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultChecked);
    const current = checked ?? inner;
    const id = React.useId();
    const toggle = () => {
      const next = !current;
      if (checked === undefined) setInner(next);
      onChange?.(next);
    };

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 shadow-sm sm:p-4", className)}
        {...props}
      >
        <div className="flex items-start gap-3">
          <button
            id={id}
            type="button"
            role="checkbox"
            aria-checked={current}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            onClick={toggle}
            className={cn(
              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors",
              current ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card",
              error && !current && "border-destructive"
            )}
          >
            {current && <FxCheck size={12} strokeWidth={3} />}
          </button>
          <label htmlFor={id} className="min-w-0 flex-1 cursor-pointer text-xs leading-snug text-muted-foreground">
            {label ?? (
              <>
                I agree to the{" "}
                <a href={termsHref} onClick={(e) => e.stopPropagation()} className="font-semibold text-primary underline-offset-2 hover:underline">
                  Terms of service
                </a>{" "}
                and confirm I have read the{" "}
                <a href={privacyHref} onClick={(e) => e.stopPropagation()} className="font-semibold text-primary underline-offset-2 hover:underline">
                  Privacy policy
                </a>
                .
              </>
            )}
          </label>
        </div>
        {error && (
          <p id={`${id}-error`} role="alert" className="mt-2 text-[11px] font-medium text-destructive">
            {error}
          </p>
        )}
      </div>
    );
  }
);
TermsConsentRow.displayName = "TermsConsentRow";

export { TermsConsentRow };
