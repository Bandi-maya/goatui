"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TicketCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  eventName?: string;
  /** Preformatted, e.g. "Fri 12 Dec, 19:00". */
  when?: string;
  venue?: string;
  holderName?: string;
  /** e.g. "Sec B · Row 4 · Seat 12". */
  seat?: string;
  ticketType?: string;
  reference?: string;
  /** Decorative QR-style code; hidden when false. */
  showCode?: boolean;
}

/** Event ticket card with seat details, holder and a decorative scannable code. */
export const TicketCard = React.forwardRef<HTMLDivElement, TicketCardProps>(function TicketCard(
  { className, eventName, when, venue, holderName, seat, ticketType, reference, showCode = true, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card text-card-foreground", className)} {...props}>
      <div className="bg-primary p-4 text-primary-foreground">
        <p className="text-base font-bold break-words">{eventName}</p>
        <p className="mt-0.5 text-xs opacity-90 tabular-nums">{when}{venue && ` · ${venue}`}</p>
      </div>
      <div className="flex items-stretch">
        <dl className="min-w-0 flex-1 space-y-2 p-4 text-sm">
          {holderName && <div><dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Ticket holder</dt><dd className="font-medium text-foreground break-words">{holderName}</dd></div>}
          {seat && <div><dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Seat</dt><dd className="font-medium tabular-nums text-foreground">{seat}</dd></div>}
          {ticketType && <div><dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Type</dt><dd className="font-medium text-foreground">{ticketType}</dd></div>}
          {reference && <div><dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Reference</dt><dd className="font-medium tabular-nums text-foreground">{reference}</dd></div>}
        </dl>
        {showCode && (
          <div className="flex w-28 shrink-0 flex-col items-center justify-center gap-1 border-s border-dashed border-border p-4">
            <svg viewBox="0 0 40 40" aria-hidden className="size-20 text-foreground">
              {Array.from({ length: 25 }, (_, i) => ((i * 7919) % 5 < 2 ? (
                <rect key={i} x={(i % 5) * 8} y={Math.floor(i / 5) * 8} width="7" height="7" fill="currentColor" />
              ) : null))}
            </svg>
            <span className="text-[9px] tabular-nums text-muted-foreground">{reference}</span>
          </div>
        )}
      </div>
    </div>
  );
});
