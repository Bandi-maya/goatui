"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QuietHoursNoticeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Quiet hours start text. */
  from: string;
  /** Quiet hours end text. */
  to: string;
  /** Whether quiet hours are on now. Supplied by the parent. */
  active: boolean;
  /** Short asks for visitors. */
  asks?: string[];
}

/** A ward quiet hours notice. A heading in words (Quiet hours are on until 7:00 am, or Quiet hours start at 9:00 pm), a list of asks for visitors and a moon mark. Solid frame while on, dashed while off. */
const QuietHoursNotice = React.forwardRef<HTMLDivElement, QuietHoursNoticeProps>(({ from, to, active, asks = ["Keep voices low", "Phones on silent", "Use the side lamp, not the main light"], className, ...props }, ref) => (
  <div ref={ref} role="note" className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", active ? "border-foreground" : "border-dashed border-border", className)} {...props}>
    <div className="flex items-start gap-2.5">
      <span aria-hidden className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-foreground", active && "bg-foreground text-background")}><svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 12.5A6.5 6.5 0 017.5 4a6.5 6.5 0 108.5 8.5z" /></svg></span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">{active ? `Quiet hours are on until ${to}` : `Quiet hours start at ${from}`}</p>
        <p className="text-xs text-muted-foreground">{from} to {to} every night</p>
        <ul className="mt-1.5 space-y-0.5 text-xs text-foreground">{asks.map((a) => <li key={a} className="flex gap-1.5"><span aria-hidden>-</span><span className="min-w-0 break-words">{a}</span></li>)}</ul>
      </div>
    </div>
  </div>
));
QuietHoursNotice.displayName = "QuietHoursNotice";

export { QuietHoursNotice };
