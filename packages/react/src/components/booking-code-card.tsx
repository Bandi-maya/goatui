"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck, IconCopy } from "../lib/sections";

export interface BookingCodeCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  /** e.g. "Flight HYD-DEL". */
  label: string;
  code: string;
  /** e.g. "Booked Nov 24 · Refundable". */
  note?: string;
}

/** Booking confirmation card: big code with a copy button and confirm state. */
const BookingCodeCard = React.forwardRef<HTMLElement, BookingCodeCardProps>(
  ({ className, "aria-label": ariaLabel, label, code, note, ...props }, ref) => {
    const [copied, setCopied] = React.useState(false);
    const copy = async () => {
      try {
        await navigator.clipboard.writeText(code);
      } catch {
        // Clipboard unavailable in some contexts; still show intent.
      }
      setCopied(true);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-sm px-4 py-8 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</p>
            <p className="mt-2 text-3xl font-bold tracking-[0.2em] tabular-nums text-foreground">{code}</p>
            {note && <p className="mt-1 text-xs text-muted-foreground">{note}</p>}
            <button
              type="button"
              onClick={copy}
              aria-live="polite"
              className={cn(
                "mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                copied ? "bg-success/10 text-success" : "bg-primary text-primary-foreground hover:opacity-90"
              )}
            >
              {copied ? <IconCheck size={15} /> : <IconCopy size={15} />}
              {copied ? "Copied" : "Copy code"}
            </button>
          </div>
        </div>
      </section>
    );
  }
);
BookingCodeCard.displayName = "BookingCodeCard";

export { BookingCodeCard };
