"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PerforatedTicketCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "children"> {
  event: string;
  date: string;
  venue: string;
  /** Seat or admission text, such as "Section B, Row 4, Seat 12" or "General admission". */
  seat: string;
  /** Ticket code shown as text under the code placeholder. */
  code: string;
}

/** Ticket with a perforated stub and a code placeholder. The placeholder is decorative: the code is also written out. */
const PerforatedTicketCard = React.forwardRef<HTMLElement, PerforatedTicketCardProps>(({ event, date, venue, seat, code, className, ...props }, ref) => (
  <article ref={ref} aria-label={`Ticket for ${event}`} className={cn("flex w-full max-w-[440px] overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-md", className)} {...props}>
    <div className="min-w-0 flex-1 p-4">
      <h3 className="m-0 truncate text-lg font-semibold">{event}</h3>
      <p className="mt-1 text-sm">{date}</p>
      <p className="text-sm text-muted-foreground">{venue}</p>
      <p className="mt-2 text-sm font-medium">{seat}</p>
    </div>
    <div aria-hidden="true" className="relative w-0 border-l-2 border-dashed border-border">
      <span className="absolute -left-2 -top-2 size-4 rounded-full bg-background" />
      <span className="absolute -bottom-2 -left-2 size-4 rounded-full bg-background" />
    </div>
    <div className="flex w-32 shrink-0 flex-col items-center justify-center gap-1 p-3">
      <span aria-hidden="true" className="grid size-20 grid-cols-5 gap-px rounded-md border border-border bg-background p-1">
        {Array.from({ length: 25 }, (_, i) => <span key={i} className={cn("rounded-[1px]", (i * 7 + code.length + (code.charCodeAt(i % Math.max(code.length, 1)) || 0)) % 3 ? "bg-foreground" : "bg-transparent")} />)}
      </span>
      <span className="font-mono text-[10px] tracking-wider text-muted-foreground">{code}</span>
    </div>
  </article>
));
PerforatedTicketCard.displayName = "PerforatedTicketCard";

export { PerforatedTicketCard };
