"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface NewsletterInlineFormProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSubmit"> {
  "aria-label": string;
  title?: string;
  sub?: string;
  placeholder?: string;
  submitLabel?: string;
  successMessage?: string;
  errorMessage?: string;
  /** Controlled email value. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called with the validated address; may be async. */
  onSubscribe?: (email: string) => void | Promise<void>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Compact in-article newsletter box: one inline email row with validation and a success state. */
const NewsletterInlineForm = React.forwardRef<HTMLElement, NewsletterInlineFormProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      title = "Enjoying this?",
      sub,
      placeholder = "you@example.com",
      submitLabel = "Subscribe",
      successMessage = "You are on the list.",
      errorMessage = "Enter a valid email address.",
      value,
      defaultValue = "",
      onValueChange,
      onSubscribe,
      ...props
    },
    ref
  ) => {
    const uid = React.useId();
    const inputId = `nl-inline-email-${uid}`;
    const errorId = `nl-inline-error-${uid}`;
    const [inner, setInner] = React.useState(defaultValue);
    const email = value ?? inner;
    const [error, setError] = React.useState(false);
    const [busy, setBusy] = React.useState(false);
    const [done, setDone] = React.useState(false);
    const setEmail = (v: string) => {
      if (value === undefined) setInner(v);
      onValueChange?.(v);
      if (error) setError(false);
    };
    const submit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!EMAIL_RE.test(email)) {
        setError(true);
        return;
      }
      setBusy(true);
      try {
        await onSubscribe?.(email);
        setDone(true);
      } finally {
        setBusy(false);
      }
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-xl border border-border bg-card p-4 sm:p-5">
            {done ? (
              <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                <IconCheck size={16} className="shrink-0 text-success" />
                {successMessage}
              </p>
            ) : (
              <>
                <p className="text-sm font-semibold text-foreground sm:text-base">{title}</p>
                {sub && <p className="mt-1 text-sm text-muted-foreground">{sub}</p>}
                <form onSubmit={submit} noValidate className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <label className="sr-only" htmlFor={inputId}>Email address</label>
                  <input
                    id={inputId}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={placeholder}
                    aria-invalid={error || undefined}
                    aria-describedby={error ? errorId : undefined}
                    className="min-h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {busy ? "…" : submitLabel}
                  </button>
                </form>
                {error && (
                  <p id={errorId} role="alert" className="mt-2 text-sm text-destructive">
                    {errorMessage}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    );
  }
);
NewsletterInlineForm.displayName = "NewsletterInlineForm";

export { NewsletterInlineForm };
