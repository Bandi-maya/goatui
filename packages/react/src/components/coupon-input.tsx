"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck, IconCross } from "../lib/sections";

export interface CouponInputProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  title?: string;
  placeholder?: string;
  applyLabel?: string;
  invalidMessage?: string;
  appliedMessage?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (code: string) => void;
  /** Return true (or a promise of it) when the code is accepted. */
  onApply?: (code: string) => boolean | Promise<boolean>;
  onRemove?: () => void;
}

/** Coupon code row: apply, then swap to a removable applied pill; bad codes show an error. */
const CouponInput = React.forwardRef<HTMLElement, CouponInputProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      title = "Have a code?",
      placeholder = "Enter code",
      applyLabel = "Apply",
      invalidMessage = "That code did not work.",
      appliedMessage = "applied",
      value,
      defaultValue = "",
      onValueChange,
      onApply,
      onRemove,
      ...props
    },
    ref
  ) => {
    const [inner, setInner] = React.useState(defaultValue);
    const code = value ?? inner;
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState(false);
    const [applied, setApplied] = React.useState<string | null>(null);
    const uid = React.useId();
    const submit = async (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = code.trim();
      if (!trimmed) return;
      setBusy(true);
      try {
        const ok = (await onApply?.(trimmed)) ?? false;
        if (ok) {
          setApplied(trimmed);
          setError(false);
        } else {
          setError(true);
        }
      } finally {
        setBusy(false);
      }
    };
    const remove = () => {
      setApplied(null);
      if (value === undefined) setInner("");
      onRemove?.();
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-md px-4 py-6 sm:px-6">
          <p className="text-sm font-semibold text-foreground">{title}</p>
          {applied ? (
            <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-success/40 bg-success/5 px-4 py-2.5">
              <span className="flex min-w-0 items-center gap-2 text-sm">
                <IconCheck size={16} className="shrink-0 text-success" />
                <span className="truncate font-medium text-foreground">{applied}</span>
                <span className="shrink-0 text-muted-foreground">{appliedMessage}</span>
              </span>
              <button
                type="button"
                aria-label="Remove code"
                onClick={remove}
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <IconCross size={16} />
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-2 flex gap-2">
              <label className="sr-only" htmlFor={uid}>Coupon code</label>
              <input
                id={uid}
                value={code}
                onChange={(e) => {
                  if (value === undefined) setInner(e.target.value);
                  onValueChange?.(e.target.value);
                  if (error) setError(false);
                }}
                placeholder={placeholder}
                aria-invalid={error || undefined}
                aria-describedby={error ? `${uid}-error` : undefined}
                className="min-h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-4 text-sm uppercase tracking-wide text-foreground placeholder:normal-case placeholder:tracking-normal placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <button
                type="submit"
                disabled={busy}
                className="inline-flex min-h-11 shrink-0 items-center rounded-xl border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {busy ? "…" : applyLabel}
              </button>
            </form>
          )}
          {error && (
            <p id={`${uid}-error`} role="alert" className="mt-2 text-sm text-destructive">
              {invalidMessage}
            </p>
          )}
        </div>
      </section>
    );
  }
);
CouponInput.displayName = "CouponInput";

export { CouponInput };
