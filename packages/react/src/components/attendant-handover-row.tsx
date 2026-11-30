"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface AttendantHandoverRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  outgoing?: string;
  incoming?: string;
  shiftEnd?: string;
  openTickets?: number;
  keysOnBoard?: number;
  note?: string;
}

/** Attendant handover row: outgoing to incoming shift with open tickets and keys. */
export const AttendantHandoverRow = React.forwardRef<HTMLDivElement, AttendantHandoverRowProps>(function AttendantHandoverRow(
  {
    className,
    outgoing = "Prakash",
    incoming = "Salman",
    shiftEnd = "10:00 PM",
    openTickets = 14,
    keysOnBoard = 14,
    note = "A-0231 has a scratch noted at intake; guest informed.",
    ...props
  },
  ref
) {
  const mismatch = openTickets !== keysOnBoard;
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center gap-2.5">
        <InitialsAvatar name={outgoing} size={28} className="grid shrink-0 place-items-center rounded-full bg-muted font-semibold text-foreground" />
        <p className="min-w-0 flex-1 break-words text-sm text-foreground">
          <span className="font-medium">{outgoing}</span>
          <span className="text-muted-foreground"> hands over to </span>
          <span className="font-medium">{incoming}</span>
        </p>
        <InitialsAvatar name={incoming} size={28} className="grid shrink-0 place-items-center rounded-full bg-muted font-semibold text-foreground" />
      </div>
      <p className="mt-1.5 break-words text-xs text-muted-foreground">
        Shift ends {shiftEnd} · <span className="tabular-nums">{openTickets} open tickets</span> ·{" "}
        <span className={cn("tabular-nums", mismatch ? "font-medium text-destructive" : "")}>{keysOnBoard} keys on the board{mismatch ? " (mismatch)" : ""}</span>
      </p>
      <p className="mt-1.5 break-words rounded-md bg-muted px-2.5 py-1.5 text-xs leading-relaxed text-muted-foreground">{note}</p>
    </div>
  );
});
