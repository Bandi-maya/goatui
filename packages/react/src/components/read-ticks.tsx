"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TickStatus = "sending" | "sent" | "delivered" | "read";
export interface ReadTicksProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: TickStatus;
  /** Show the status word next to the icon. */
  showLabel?: boolean;
}

const WORD: Record<TickStatus, string> = { sending: "Sending", sent: "Sent", delivered: "Delivered", read: "Read" };

/** Message status. A clock means sending, one tick sent, two ticks delivered, and two ticks inside a ring read. The word is always available to screen readers and optional on screen. */
const ReadTicks = React.forwardRef<HTMLSpanElement, ReadTicksProps>(({ status, showLabel = false, className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex items-center gap-1 text-xs text-muted-foreground", className)} {...props}>
    <svg viewBox="0 0 24 14" aria-hidden className="h-3.5 w-6 text-foreground" fill="none" stroke="currentColor" strokeWidth={status === "read" ? 2.2 : 1.6} strokeLinecap="round" strokeLinejoin="round">
      {status === "sending" ? <><circle cx="12" cy="7" r="5" /><path d="M12 4.5V7l1.8 1.2" /></> : status === "sent" ? <path d="M8 7.5l3 3 5-7" /> : <><path d="M4 7.5l3 3 5-7" /><path d="M11 9.5l1 1 6-7.5" /></>}
      {status === "read" && <rect x="1" y="0.5" width="22" height="13" rx="3" strokeWidth="1" />}
    </svg>
    {showLabel ? <span aria-hidden>{WORD[status]}</span> : null}
    <span className="sr-only">{WORD[status]}</span>
  </span>
));
ReadTicks.displayName = "ReadTicks";

export { ReadTicks };
