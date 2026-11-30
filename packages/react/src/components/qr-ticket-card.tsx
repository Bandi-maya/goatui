"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card } from "../lib/status-kit";

export interface QrTicketCardProps {
  event: string;
  holder: string;
  ticketType: string;
  /** Printed under the code and used as its accessible name. */
  code: string;
  when?: string;
  where?: string;
  /** Dark modules as true. Make it with your own QR encoder; this component only draws it. */
  matrix?: readonly (readonly boolean[])[];
  used?: boolean;
  className?: string;
}

/** Entry ticket. Draws a QR matrix you supply (crisp SVG, always dark on white so it scans in dark mode) and prints the code; without a matrix it shows the code only. */
function QrTicketCard({ event, holder, ticketType, code, when, where, matrix, used = false, className }: QrTicketCardProps) {
  const n = matrix?.length ?? 0;
  return (
    <section aria-label={`Ticket for ${event}`} className={cn(card, "w-full max-w-xs space-y-3 text-center", className)}>
      <header><h3 className="text-base font-semibold text-foreground">{event}</h3><p className="text-xs text-muted-foreground">{[when, where].filter(Boolean).join(", ")}</p></header>
      {n > 0 ? (
        <div className={cn("mx-auto w-44 rounded-xl bg-white p-3", used && "opacity-40")}>
          <svg role="img" aria-label={`QR code ${code}`} viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges" className="h-full w-full">
            {matrix!.flatMap((row, y) => row.map((on, x) => (on ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#000" /> : null)))}
          </svg>
        </div>
      ) : <p className="mx-auto w-44 rounded-xl border border-dashed border-border p-6 text-xs text-muted-foreground">No QR supplied</p>}
      <p className="font-mono text-sm tracking-wider text-foreground">{code}</p>
      <p className="text-sm text-foreground">{holder}<span className="text-muted-foreground">, {ticketType}</span></p>
      <p role="status" className={cn("text-sm font-medium", used ? "text-destructive" : "text-success")}>{used ? "Already used" : "Valid"}</p>
    </section>
  );
}

export { QrTicketCard };
