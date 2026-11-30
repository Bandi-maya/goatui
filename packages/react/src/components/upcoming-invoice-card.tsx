"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon, CalendarIcon } from "../lib/icons";

export interface UpcomingInvoiceLine {
  id: string;
  label: string;
  amount: number;
  note?: string;
}

export interface UpcomingInvoice {
  period: string;
  date: string;
  currency?: string;
  lines: UpcomingInvoiceLine[];
  prorationNote?: string;
}

export interface UpcomingInvoiceCardProps extends React.HTMLAttributes<HTMLDivElement> {
  invoice?: UpcomingInvoice;
  onView?: () => void;
}

const DEFAULT_INVOICE: UpcomingInvoice = {
  period: "Dec 2026",
  date: "1 Jan 2027",
  currency: "Rs ",
  lines: [
    { id: "l-1", label: "Growth plan", amount: 4999 },
    { id: "l-2", label: "3 extra seats", amount: 897, note: "Rs 299 each" },
    { id: "l-3", label: "Proration credit", amount: -450, note: "Seat removed 14 Dec" },
  ],
  prorationNote: "Includes proration for mid-cycle seat changes.",
};

function format(amount: number, currency: string) {
  const abs = Math.abs(amount).toLocaleString("en-IN");
  return `${amount < 0 ? "-" : ""}${currency}${abs}`;
}

const UpcomingInvoiceCard = React.forwardRef<HTMLDivElement, UpcomingInvoiceCardProps>(
  ({ className, invoice = DEFAULT_INVOICE, onView, ...props }, ref) => {
    const currency = invoice.currency ?? "Rs ";
    const total = invoice.lines.reduce((sum, l) => sum + l.amount, 0);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Upcoming invoice</p>
            <h3 className="mt-0.5 font-serif text-lg text-foreground">{invoice.period}</h3>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
            <CalendarIcon className="h-3 w-3" aria-hidden />
            {invoice.date}
          </span>
        </div>
        <ul className="mt-3 space-y-1.5 border-t border-dashed border-border pt-3">
          {invoice.lines.map((l) => (
            <li key={l.id} className="flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0">
                <span className="text-foreground">{l.label}</span>
                {l.note ? <span className="block text-[11px] text-muted-foreground">{l.note}</span> : null}
              </span>
              <span
                className={cn(
                  "shrink-0 tabular-nums",
                  l.amount < 0 ? "text-success" : "text-foreground"
                )}
              >
                {format(l.amount, currency)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-baseline justify-between border-t border-border pt-3">
          <span className="text-sm font-medium text-foreground">Total due</span>
          <span className="font-serif text-lg tabular-nums text-foreground">{format(total, currency)}</span>
        </div>
        {invoice.prorationNote ? (
          <p className="mt-2 text-[11px] text-muted-foreground">{invoice.prorationNote}</p>
        ) : null}
        <button
          type="button"
          onClick={onView}
          className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary transition-colors hover:text-primary/80"
        >
          View billing history
          <ArrowRightIcon className="h-3 w-3" aria-hidden />
        </button>
      </div>
    );
  }
);
UpcomingInvoiceCard.displayName = "UpcomingInvoiceCard";

export { UpcomingInvoiceCard };
