"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface TicketDetailHx { label: string; value: string }
export interface TicketCardPropsHx extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  event: string;
  venue?: string;
  /** Date and time text. */
  when?: string;
  details?: TicketDetailHx[];
  /** Image url of the code. The app draws the real QR, nothing is generated here. */
  qrSrc?: string;
  /** Text under the code, for example the ticket id. */
  qrCaption?: string;
  /** Dims the code and says why, for example "Used". */
  voidReason?: string;
}

/** Ticket with a perforation and a code box. Pass the real code image as qrSrc. */
export const TicketCardHx = React.forwardRef<HTMLDivElement, TicketCardPropsHx>(({ event, venue, when, details, qrSrc, qrCaption, voidReason, className, label, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={label ?? `Ticket for ${event}`} className={cn("box-border w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-card text-foreground", className)} {...props}>
    <div className="grid gap-1 p-4">
      <h3 className="m-0 text-lg font-bold">{event}</h3>
      {venue && <p className="m-0 text-xs text-muted-foreground">{venue}</p>}
      {when && <p className="m-0 text-sm font-medium tabular-nums">{when}</p>}
      {details && details.length > 0 && <dl className="m-0 mt-2 grid grid-cols-3 gap-2">{details.map((d) => <div key={d.label}><dt className="text-[11px] uppercase tracking-wide text-muted-foreground">{d.label}</dt><dd className="m-0 text-sm font-semibold">{d.value}</dd></div>)}</dl>}
    </div>
    <div aria-hidden className="relative h-0 border-t-2 border-dashed border-border"><span className="absolute -left-3 -top-3 h-6 w-6 rounded-full border border-border bg-background" /><span className="absolute -right-3 -top-3 h-6 w-6 rounded-full border border-border bg-background" /></div>
    <div className="grid justify-items-center gap-1.5 p-4">
      <div className={cn("grid h-36 w-36 place-items-center overflow-hidden rounded-lg border border-border bg-white p-2", voidReason && "opacity-40")}>{qrSrc ? <img src={qrSrc} alt="" className="h-full w-full object-contain" /> : <span className="text-xs text-neutral-500">No code yet</span>}</div>
      {voidReason && <p role="status" className="m-0 text-xs font-semibold text-destructive">{voidReason}</p>}
      {qrCaption && <p className="m-0 text-xs tabular-nums text-muted-foreground">{qrCaption}</p>}
    </div>
  </div>
));
TicketCardHx.displayName = "TicketCardHx";
