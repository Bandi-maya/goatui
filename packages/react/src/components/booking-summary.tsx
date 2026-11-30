"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BookingLine { label: string; value: string }

export interface BookingSummaryProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  lines: BookingLine[];
  /** Total text, such as "$85.00". */
  total?: string;
  /** Fine print, such as the cancellation policy. */
  note?: string;
  confirmLabel?: string;
  onConfirm?: () => void;
  /** Disables Confirm and shows a busy label. */
  busy?: boolean;
}

/** A booking summary: key/value lines, an optional total, a policy note, and a Confirm button that locks while busy. */
const BookingSummary = React.forwardRef<HTMLElement, BookingSummaryProps>(({ title = "Booking summary", lines, total, note, confirmLabel = "Confirm booking", onConfirm, busy, className, ...props }, ref) => (
  <section ref={ref} aria-label={title} className={cn("w-80 max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
    <h3 className="m-0 mb-2 text-base font-semibold text-foreground">{title}</h3>
    <dl className="m-0">{lines.map((l) => <div key={l.label} className="flex justify-between gap-4 border-b border-border/60 py-2 text-sm"><dt className="text-muted-foreground">{l.label}</dt><dd className="m-0 text-right font-medium text-foreground">{l.value}</dd></div>)}</dl>
    {total && <p className="m-0 mt-3 flex justify-between text-base font-semibold tabular-nums text-foreground"><span>Total</span><span>{total}</span></p>}
    {note && <p className="m-0 mt-2 text-xs leading-4 text-muted-foreground">{note}</p>}
    {onConfirm && <button type="button" disabled={busy} aria-busy={busy} onClick={onConfirm} className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-100 active:scale-[0.97] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{busy ? "Booking..." : confirmLabel}</button>}
  </section>
));
BookingSummary.displayName = "BookingSummary";

export { BookingSummary };
