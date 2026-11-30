"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface NewsletterInlineFormPropsWorker extends Omit<React.HTMLAttributes<HTMLFormElement>, "onSubmit"> {
  onSubscribe?: (email: string) => void;
  inputPlaceholder?: string;
  buttonLabel?: string;
  successMessage?: string;
}

/** Compact inline newsletter signup (footers, sidebars, post endings). */
export const NewsletterInlineFormWorker = React.forwardRef<HTMLFormElement, NewsletterInlineFormPropsWorker>(function NewsletterInlineFormWorker(
  { className, onSubscribe, inputPlaceholder = "you@example.com", buttonLabel = "Subscribe", successMessage = "You're on the list!", ...props }, ref
) {
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);
  if (done) {
    return (
      <p ref={ref as never} role="status" className={cn("text-sm font-medium text-success", className)}>
        {successMessage}
      </p>
    );
  }
  return (
    <form
      ref={ref}
      className={cn("flex w-full max-w-sm items-center gap-2", className)}
      onSubmit={(e) => {
        e.preventDefault();
        if (!email.trim()) return;
        onSubscribe?.(email.trim());
        setDone(true);
      }}
      {...props}
    >
      <label htmlFor="newsletter-inline-email" className="min-w-0 flex-1">
        <span className="sr-only">Email</span>
        <input
          type="email" autoComplete="email" id="newsletter-inline-email" required
          value={email} onChange={(e) => setEmail(e.target.value)} placeholder={inputPlaceholder}
          className={cn("h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground", FOCUS_RING)}
        />
      </label>
      <button type="submit" className={cn("h-10 shrink-0 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
        {buttonLabel}
      </button>
    </form>
  );
});
