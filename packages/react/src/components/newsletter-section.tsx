"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface NewsletterSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSubmit"> {
  title?: string;
  description?: string;
  onSubscribe?: (email: string) => void;
  inputPlaceholder?: string;
  buttonLabel?: string;
  /** Small print under the form. */
  note?: string;
}

/** Migration of gallery newsletter-1 (goat-blocks). Blue accent converted to primary token. */
export const NewsletterSection = React.forwardRef<HTMLElement, NewsletterSectionProps>(function NewsletterSection(
  { className, title = "Sign up for our newsletter", description, onSubscribe, inputPlaceholder = "Enter your email", buttonLabel = "Sign Up", note, ...props }, ref
) {
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);
  return (
    <section ref={ref} className={cn("w-full bg-muted", className)} {...props}>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="max-w-prose">
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{title}</h2>
          {description && <p className="mt-4 text-pretty text-muted-foreground">{description}</p>}
        </div>
        {done ? (
          <p role="status" className="mt-6 text-sm font-medium text-success">Thanks for subscribing!</p>
        ) : (
          <form
            className="mt-6 flex max-w-xl flex-col gap-4 sm:flex-row sm:items-center"
            onSubmit={(e) => {
              e.preventDefault();
              if (!email.trim()) return;
              onSubscribe?.(email.trim());
              setDone(true);
            }}
          >
            <label htmlFor="newsletter-section-email" className="flex-1">
              <span className="sr-only">Email</span>
              <input
                type="email" autoComplete="email" id="newsletter-section-email" required
                value={email} onChange={(e) => setEmail(e.target.value)} placeholder={inputPlaceholder}
                className={cn("h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground", FOCUS_RING)}
              />
            </label>
            <button type="submit" className={cn("h-12 rounded-lg bg-primary px-8 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
              {buttonLabel}
            </button>
          </form>
        )}
        {note && !done && <p className="mt-3 text-xs text-muted-foreground">{note}</p>}
      </div>
    </section>
  );
});
