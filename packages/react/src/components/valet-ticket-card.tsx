"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ValetTicketCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  ticketNumber?: string;
  plate?: string;
  vehicle?: string;
  droppedAt?: string;
  stand?: string;
}

/** Valet ticket card: claim stub with the big ticket number. */
export const ValetTicketCard = React.forwardRef<HTMLDivElement, ValetTicketCardProps>(function ValetTicketCard(
  {
    className,
    ticketNumber = "A-0237",
    plate = "KA 05 MJ 4412",
    vehicle = "White SUV",
    droppedAt = "7:42 PM",
    stand = "Grand Hyatt portico",
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm overflow-hidden rounded-lg border border-border bg-card", className)} {...props}>
      <div className="flex items-center justify-between gap-3 p-3.5">
        <div className="min-w-0">
          <p className="break-words text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Valet claim ticket</p>
          <p className="break-words text-2xl font-bold tabular-nums tracking-tight text-foreground">{ticketNumber}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="break-words text-sm font-semibold tabular-nums text-foreground">{plate}</p>
          <p className="break-words text-xs text-muted-foreground">{vehicle}</p>
        </div>
      </div>
      <div className="border-t border-dashed border-border px-3.5 py-2">
        <p className="break-words text-xs text-muted-foreground">
          Dropped {droppedAt} · {stand}. Show this number to collect your keys.
        </p>
      </div>
    </div>
  );
});
