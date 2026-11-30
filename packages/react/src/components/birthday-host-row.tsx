"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BirthdayHostRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Host name. */
  host: string;
  /** Guest of honour. */
  guestOfHonour: string;
  /** Age turning, when given. */
  turning?: number;
  /** Guests expected. */
  guests: number;
  /** Whether the host has confirmed. Supplied by the parent. */
  confirmed: boolean;
  /** Called when Contact host is pressed. */
  onContact?: () => void;
}

/** A birthday host row. Host, the guest of honour with age, guests expected and the state in words (Host confirmed, Waiting for a host) with a mark and a frame from the success and plain tokens. A Contact host button shows when set. */
const BirthdayHostRow = React.forwardRef<HTMLDivElement, BirthdayHostRowProps>(({ host, guestOfHonour, turning, guests, confirmed, onContact, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", confirmed ? "border-success" : "border-border", className)} {...props}>
    <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{guestOfHonour}{turning !== undefined ? `, turning ${turning}` : ""}</p><p className="text-xs text-muted-foreground">Host {host}, {guests} {guests === 1 ? "guest" : "guests"} expected</p><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{confirmed && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{confirmed ? "Host confirmed" : "Waiting for a host"}</p></div>
    {onContact && <button type="button" onClick={onContact} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Contact host</button>}
  </div>
));
BirthdayHostRow.displayName = "BirthdayHostRow";

export { BirthdayHostRow };
