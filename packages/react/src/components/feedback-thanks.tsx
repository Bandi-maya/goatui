import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "./trust-icons";

export interface FeedbackThanksProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  heading?: string;
  message?: string;
  /** Label of the optional follow-up button. */
  actionLabel?: string;
  onAction?: () => void;
}

/** A thank-you state with a check ring, a short message and an optional button. Announced politely. */
const FeedbackThanks = React.forwardRef<HTMLElement, FeedbackThanksProps>(({ heading = "Thank you", message = "Your feedback helps us improve.", actionLabel, onAction, className, ...props }, ref) => (
  <section ref={ref} role="status" className={cn("w-[24rem] max-w-full rounded-2xl border border-border bg-card p-6 text-center", className)} {...props}>
    <span aria-hidden className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600"><CheckIcon className="h-7 w-7" /></span>
    <h3 className="m-0 mt-3 text-base font-semibold text-foreground">{heading}</h3>
    <p className="m-0 mt-1 text-sm text-muted-foreground">{message}</p>
    {actionLabel && <button type="button" onClick={onAction} className="mt-4 inline-flex h-11 items-center rounded-full border border-border px-5 text-sm font-medium text-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">{actionLabel}</button>}
  </section>
));
FeedbackThanks.displayName = "FeedbackThanks";
export { FeedbackThanks };
